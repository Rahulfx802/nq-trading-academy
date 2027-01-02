import {nqHistory} from './nq-history.mjs'
import {portal,desk} from './portal.mjs'
import {profile} from './profile.mjs'
import {futures} from './futures.mjs'

export const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'same-origin'}
const json=(data,status=200)=>Response.json(data,{status,headers})
const deny=(status=403)=>json({error:'Access unavailable'},status)
const html=body=>new Response(body,{headers:{...headers,'Content-Type':'text/html;charset=utf-8'}})
const actions={
  approve:['active','pending'],reject:['rejected','pending'],suspend:['suspended','active'],
  revoke:['revoked','active','suspended'],reinstate:['active','suspended','revoked','rejected']
}
async function roster(db) {
  const {results:members}=await db.prepare(`SELECT m.uid,m.email,m.status,m.version,m.created,m.seen,m.views,
    (SELECT count(*) FROM json_each(l.data,'$.nq_cockpit_done_v3') WHERE type='true') AS lessons,
    (SELECT count(*) FROM json_each(l.data,'$.nq_lab_quiz') WHERE type='object') AS quizzes,
    (SELECT count(*) FROM skew_messages WHERE uid=m.uid AND sender='guest' AND unread=1) AS unread,
    (SELECT substr(body,1,120) FROM skew_messages WHERE uid=m.uid ORDER BY id DESC LIMIT 1) AS lastBody,
    (SELECT sender FROM skew_messages WHERE uid=m.uid ORDER BY id DESC LIMIT 1) AS lastSender,
    (SELECT at FROM skew_messages WHERE uid=m.uid ORDER BY id DESC LIMIT 1) AS latest
    FROM skew_members m LEFT JOIN learning l ON l.email='member:'||m.uid
    WHERE m.uid!='owner' ORDER BY m.status='pending' DESC,m.created DESC`).all()
  const {results:events}=await db.prepare(`SELECT e.action,e.at,m.email FROM skew_events e
    LEFT JOIN skew_members m ON m.uid=e.uid ORDER BY e.id DESC LIMIT 60`).all()
  const {lifetime}=await db.prepare("SELECT count(*) AS lifetime FROM skew_events WHERE action='requested'").first()
  return json({members,events,lifetime,now:Math.floor(Date.now()/1000)})
}
async function manage(db,path,b) {
  if(typeof b.uid!=='string'||b.uid==='owner'||!Number.isSafeInteger(b.version))return deny()
  let q
  if(path==='/admin/delete'){
    if(b.confirm!=='CONFIRM')return deny()
    q=db.prepare("DELETE FROM skew_members WHERE uid=? AND version=? AND status IN ('rejected','revoked','suspended')").bind(b.uid,b.version)
  }else{
    if(typeof b.action!=='string'||!Object.hasOwn(actions,b.action))return deny(400)
    const [next,...allowed]=actions[b.action]
    q=db.prepare(`UPDATE skew_members SET status=?, version=version+1 WHERE uid=? AND version=? AND status IN (${allowed.map(()=>'?')})`)
      .bind(next,b.uid,b.version,...allowed)
  }
  return (await q.run()).meta.changes===1?json({ok:true}):deny(409)
}
async function thread(db,owner,member,path,b){
  const uid=owner?b.uid:member.uid, sender=owner?'owner':'guest'
  if(typeof uid!=='string'||uid==='owner'||!(await db.prepare("SELECT 1 FROM skew_members WHERE uid=? AND status='active'").bind(uid).first()))return deny()
  if(path==='/messages/send'){
    const body=typeof b.body==='string' && b.body.trim()
    if(!body||body.length>1500)return deny(400)
    const r=await db.prepare(`INSERT INTO skew_messages(uid,sender,body) SELECT uid,?,? FROM skew_members
      WHERE uid=? AND status='active' AND (SELECT count(*) FROM skew_messages WHERE uid=? AND sender=? AND at>unixepoch()-60)<12`)
      .bind(sender,body,uid,uid,sender).run()
    if(!r.meta.changes)return deny(429)
  }
  const {results}=await db.prepare('SELECT id,sender,body,at FROM skew_messages WHERE uid=? ORDER BY id DESC LIMIT 100').bind(uid).all()
  if(results.length)await db.prepare('UPDATE skew_messages SET unread=0 WHERE uid=? AND sender<>? AND unread=1 AND id<=?').bind(uid,sender,results[0].id).run()
  return json(results.reverse())
}
export async function academyTask(db,email,task){
  if(!email||!await db.prepare("SELECT 1 FROM skew_members WHERE uid='owner' AND status='active' AND email=?").bind(email).first())return deny()
  if(task?.site!=='skew')return deny()
  const op=task.op
  if(op==='panel')return html(desk('kairo'))
  if(op==='list')return roster(db)
  if(op==='change'||op==='delete')return manage(db,'/admin/'+op,task)
  if(op==='send'||op==='read')return thread(db,true,null,'/messages/'+op,task)
  return deny()
}
export async function serve(request,env,{email,sub}){
  const url=new URL(request.url), path=url.pathname, method=request.method, db=env.DB
  const post=method==='POST'
  if(!['GET','HEAD','POST','PUT'].includes(method))return deny(405)
  if((post||method==='PUT')&&request.headers.get('Origin')!==url.origin)return deny()
  const member=await db.prepare('SELECT uid,status,subject FROM skew_members WHERE email=?').bind(email).first()
  const owner=member?.uid==='owner'
  if(member&&!owner&&member.subject!==sub)return deny()
  const active=member?.status==='active',uid=member?.uid
  const info={email,owner,uid,status:member?.status||'new'}
  if(path==='/access/status'&&method==='GET')return json(info)
  if(path.startsWith('/admin')&&!owner)return deny()
  let b={}
  if(post&&path!=='/api/futures'){
    if(request.headers.get('Content-Type')!=='application/json')return deny()
    const raw=await request.text()
    if(raw.length>10000)return deny(413)
    try{b=JSON.parse(raw)}catch{return deny(400)}
    if(path==='/admin/hub'&&owner){
      if(b?.site==='kairo')return env.JOURNAL.dispatch(email,b)
      if(b?.op==='panel')return deny()
      return academyTask(db,email,b)
    }
    if(!b||b.email!==email||b.memberId!==uid)return deny()
  }
  if(path==='/access/request'&&post){
    if(!member)await db.prepare("INSERT OR IGNORE INTO skew_members(uid,email,subject,status,seen) VALUES(?,?,?,'pending',unixepoch())").bind(crypto.randomUUID(),email,sub).run()
    else if(member.status==='rejected')await db.prepare("UPDATE skew_members SET status='pending',version=version+1,seen=unixepoch() WHERE uid=? AND status='rejected'").bind(uid).run()
    else return deny(409)
    return json({ok:true})
  }
  if(!active){
    if(method==='GET'&&['/','/index.html','/messages'].includes(path))return html(portal)
    if(method==='GET'&&path==='/assets/skew.svg')return assetResponse(await env.ASSETS.fetch(request))
    return deny()
  }
  if(path==='/admin'&&method==='GET'&&owner)return html(desk('skew'))
  if(path==='/messages'&&method==='GET')return new Response(null,{status:302,headers:{...headers,Location:owner?'/admin':'/?messages=open'}})
  if(path==='/admin/read'&&method==='GET')return roster(db)
  if(post&&['/admin/change','/admin/delete'].includes(path))return manage(db,path,b)
  if(post&&['/messages/read','/messages/send'].includes(path))return thread(db,owner,member,path,b)
  if(path==='/access/presence'&&post){
    await db.prepare("UPDATE skew_members SET seen=unixepoch(),views=views+? WHERE uid=? AND status='active'").bind(b.visit===true?1:0,uid).run()
    if(!owner&&b.visit===true)await db.prepare(`INSERT INTO skew_events(uid,action)
      SELECT uid,'Academy opened' FROM skew_members WHERE uid=? AND status='active'
      AND NOT EXISTS(SELECT 1 FROM skew_events WHERE uid=? AND action='Academy opened' AND at>unixepoch()-120)`).bind(uid,uid).run()
    const {unread}=await (owner
      ? db.prepare("SELECT count(*) AS unread FROM skew_messages JOIN skew_members USING(uid) WHERE sender='guest' AND unread=1 AND status='active'")
      : db.prepare("SELECT count(*) AS unread FROM skew_messages WHERE uid=? AND sender='owner' AND unread=1").bind(uid)).first()
    return json({unread})
  }
  if(path==='/api/nq-history')return nqHistory(request,env,headers,owner)
  if(path==='/api/futures'){
    if(!post&&method!=='GET')return deny(405)
    try{return json(await futures(db,post))}catch{return json({error:'Quotes unavailable'},503)}
  }
  const key=owner?email:'member:'+uid
  if(path==='/api/progress'){
    if(method==='GET')return json(await profile(db,email,undefined,key))
    if(method!=='PUT')return deny(405)
    if(request.headers.get('Content-Type')!=='application/json')return deny()
    const raw=await request.text()
    if(raw.length>900000)return deny(413)
    let change
    try{change=JSON.parse(raw)}catch{return deny(400)}
    if(!change||(!owner&&change.memberId!==uid))return deny()
    const result=await profile(db,email,change,key)
    return json(result,result.status)
  }
  if(!['GET','HEAD'].includes(method))return deny(405)
  const asset=await env.ASSETS.fetch(request)
  if(!asset.ok||!asset.headers.get('content-type')?.includes('text/html'))return assetResponse(asset)
  const state=await profile(db,email,undefined,key)
  state.memberId=uid
  state.owner=owner
  state.storageKey=key
  state.migrate=owner&&email===env.MIGRATION_EMAIL?.trim().toLowerCase()
  return html((await asset.text()).replace('<!--ACADEMY_STATE-->',()=>
    '<script type="application/json" id="academy-state">'+JSON.stringify(state).replaceAll('<','\\u003c')+'</script>'))
}
function assetResponse(asset){
  const response=new Response(asset.body,asset)
  for(const [k,v] of Object.entries(headers))response.headers.set(k,v)
  return response
}
