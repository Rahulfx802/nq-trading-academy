import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {serve} from './membership.mjs'
export function fixture(){
  const sql=new DatabaseSync(':memory:')
  sql.exec('CREATE TABLE learning(email TEXT PRIMARY KEY,rev INTEGER,data TEXT,previous TEXT)')
  sql.exec(readFileSync('sync/schema.sql','utf8'))
  sql.exec("INSERT INTO skew_members(uid,email,status) VALUES('owner','owner@example.org','active')")
  const DB={prepare(query){
    const stmt=sql.prepare(query)
    let args=[]
    return {bind(...a){args=a;return this},first(){return stmt.get(...args)},all(){return {results:stmt.all(...args)}},run(){return {meta:stmt.run(...args)}}}
  }}
  const ASSETS={fetch(){return new Response('PRIVATE<!--ACADEMY_STATE-->',{headers:{'content-type':'text/html'}})}}
  return {DB,ASSETS}
}
test('OTP alone never grants academy, student or admin data',async()=>{
  const env=fixture()
  const call=(sub,path,body,origin='https://test.org',email=sub+'@example.org')=>serve(new Request('https://test.org'+path,body?{
    method:path==='/api/progress'?'PUT':'POST',headers:{Origin:origin,'Content-Type':'application/json'},
    body:JSON.stringify({email,...body})}:{}),env,{email,sub})
  const owner=(path,b)=>call('owner',path,b&&{memberId:'owner',...b})
  const read=async()=> (await owner('/admin/read')).json()
  const blocked=async()=>{
    assert.doesNotMatch(await (await call('a','/')).text(),/PRIVATE/)
    for(const path of ['/admin','/admin/read','/api/progress','/api/futures','/api/nq-history?month=index','/app.js','/lessons/_data.js','/macro-bootstrap.json','/account.js'])
      assert.equal((await call('a',path)).status,403,path)
  }
  await blocked()
  assert.equal((await call('a','/access/request',{},'https://external.org')).status,403)
  assert.equal((await call('a','/access/request',{email:'owner@example.org'})).status,403)
  await call('a','/access/request',{})
  await blocked()
  const {uid}= (await read()).members[0], a=(path,b)=>call('a',path,b&&{memberId:uid,...b})
  assert.equal((await a('/admin/change',{uid,version:1,action:'approve'})).status,403)
  const change=async(action,version,status=200)=>assert.equal((await owner('/admin/change',{uid,version,action})).status,status)
  await change('reject',1)
  await a('/access/request',{})
  await change('approve',1,409)
  await change('approve',3)
  assert.equal((await call('other','/',undefined,undefined,'a@example.org')).status,403)
  assert.equal((await a('/admin/read')).status,403)
  assert.equal((await a('/access/presence',{visit:true})).status,200)
  assert.match(await (await a('/')).text(),/PRIVATE/)
  assert.equal((await owner('/admin/change',{action:'suspend',uid:'owner',version:1})).status,403)
  const data={nq_cockpit_done_v3:{m1:true,m2:false},nq_lab_quiz:{m1:{best:4}},nq_p3_notes:{m1:'secret'}}
  assert.equal((await a('/api/progress',{rev:0,data})).status,200)
  assert.equal((await a('/api/progress',{memberId:'owner',rev:1,data})).status,403)
  assert.deepEqual((await (await owner('/api/progress')).json()).data,{})
  await call('b','/access/request',{})
  const second=(await read()).members.find(m=>m.uid!==uid)
  await owner('/admin/change',{uid:second.uid,version:1,action:'approve'})
  assert.deepEqual((await (await call('b','/api/progress')).json()).data,{})
  const roster=await read(), student=roster.members.find(m=>m.uid===uid)
  assert.equal(student.lessons,1)
  assert.equal(student.quizzes,1)
  assert.equal(student.views,1)
  assert(!JSON.stringify(roster).includes('secret'))
  await a('/messages/send',{body:'hello'})
  assert.deepEqual(await (await call('b','/messages/read',{uid,memberId:second.uid})).json(),[])
  assert.equal((await (await owner('/messages/read',{uid})).json())[0].body,'hello')
  await owner('/messages/send',{uid,body:'welcome'})
  assert.equal((await (await a('/messages/read',{})).json())[1].body,'welcome')
  await change('suspend',4)
  await blocked()
  await change('revoke',5)
  await blocked()
  assert.equal((await a('/access/request',{})).status,409)
  await change('reinstate',6)
  assert.deepEqual((await (await a('/api/progress')).json()).data,data)
  await change('revoke',7)
  assert.equal((await owner('/admin/delete',{uid,version:8})).status,403)
  assert.equal((await owner('/admin/delete',{uid,version:8,confirm:'CONFIRM'})).status,200)
  await blocked()
  assert.equal(env.DB.prepare("SELECT count(*) n FROM learning").first().n,0)
  assert.equal(env.DB.prepare("SELECT count(*) n FROM skew_messages").first().n,0)
})

import {academyTask} from './membership.mjs'
import {desk,portal} from './portal.mjs'
test('shared desk verifies owner, site, origin and action before crossing services',async()=>{
  const env=fixture(),email='owner@example.org'
  const calls=[]
  env.JOURNAL={dispatch(owner,task){calls.push({owner,task});return Response.json({members:[],events:[]})}}
  const submit=(sub,b,origin='https://test.org')=>serve(new Request('https://test.org/admin/hub',{
    method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(b)
  }),env,{email:sub+'@example.org',sub})
  const skew={site:'skew',op:'list'},kairo={site:'kairo',op:'list'}
  assert.equal((await academyTask(env.DB,'guest@example.org',skew)).status,403)
  assert.equal((await academyTask(env.DB,email,kairo)).status,403)
  assert.equal((await submit('owner',kairo,'https://other.org')).status,403)
  assert.equal((await submit('owner',{op:'list',site:'unknown'})).status,403)
  assert.equal((await submit('guest',kairo)).status,403)
  assert.equal(calls.length,0)
  await submit('owner',kairo)
  assert.deepEqual(calls,[{owner:email,task:kairo}])
  env.DB.prepare("INSERT INTO skew_members(uid,email,subject,status) VALUES('id','guest@example.org','guest','pending')").run()
  const edit={op:'change',action:'approve',uid:'id',version:1}
  await submit('owner',{...edit,site:'kairo'})
  assert.equal((await (await submit('owner',skew)).json()).members[0].status,'pending')
  assert.equal((await academyTask(env.DB,email,{...edit,site:'skew'})).status,200)
  assert.equal((await submit('guest',kairo)).status,403)
  const msg={site:'skew',op:'send',uid:'id',body:'Private reply'}
  assert.equal((await submit('guest',msg)).status,403)
  assert.equal((await academyTask(env.DB,email,msg)).status,200)
  assert.equal((await (await submit('owner',skew)).json()).members[0].lastBody,'Private reply')
  assert.equal(calls.length,2)
  for(const doc of [desk('kairo'),desk('skew'),portal])new Function(doc.split('<script>')[1].split('</script>')[0])
  assert(!portal.includes('/admin/hub'))
  assert(desk('skew').includes('openMemberChat'))
})
