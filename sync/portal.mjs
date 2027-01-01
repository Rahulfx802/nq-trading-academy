export const portal=String.raw`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Skew · Member access</title><link rel="icon" href="/assets/skew.svg">
<style>
*{box-sizing:border-box} [hidden]{display:none!important}
:root{color-scheme:dark;--bg:#090f18;--panel:#101925;--raised:#162232;--line:#263649;--ink:#eff5ff;--mut:#a6b6ca;--blue:#91bcff;--green:#6cdbbb;--red:#ff989e;--gold:#edc88b;--glow:#21365b}
[data-theme=synex]{--bg:#041725;--panel:#082235;--raised:#0d3046;--line:#19445b;--blue:#70dbff;--glow:#005061}
[data-theme=glass]{--bg:#100f24;--panel:#202039c9;--raised:#323052;--line:#ffffff26;--glow:#484284;--mut:#c0c2df;--blue:#b6caff}
[data-theme=light]{color-scheme:light;--bg:#f3f6fb;--panel:#fff;--raised:#edf3fa;--line:#d9e2ee;--ink:#16243a;--mut:#51637a;--blue:#2459aa;--green:#08725b;--red:#af2335;--gold:#895713;--glow:#dae7ff}
body{margin:0;color:var(--ink);font:14px/1.5 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:radial-gradient(ellipse at 20% 0%,color-mix(in srgb,var(--glow) 42%,transparent),transparent 60%),var(--bg);min-height:100svh}
main{width:min(1200px,94%);margin:auto;padding:24px 0 60px}
section,dialog{border:1px solid var(--line);background:var(--panel);backdrop-filter:blur(24px);border-radius:15px;padding:20px;color:inherit}
header,.row,.tools,.id,.line,.brand{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
header,.row,.line{justify-content:space-between}header{margin-bottom:30px}.brand{font-weight:800;font-size:18px;letter-spacing:.14em}
.brand img{width:33px;height:33px}.tag,.pill,.email{display:inline-flex;align-items:center;border-radius:20px;font-size:12px;padding:4px 10px;letter-spacing:0;font-weight:600;color:var(--mut);background:var(--raised);max-width:100%;overflow-wrap:anywhere}
.tag,.active,.good{color:var(--green)}.pending,.suspended{color:var(--gold)}.revoked,.rejected,.danger{color:var(--red)}
.tag,.pill{background:color-mix(in srgb,currentColor 10%,transparent);border:1px solid color-mix(in srgb,currentColor 20%,transparent)}
h1,h2,p{margin:0}h1{font-size:clamp(26px,3vw,34px);letter-spacing:-.04em;line-height:1.25}h2{font-size:16px;letter-spacing:-.015em}
small,.muted,details,time{color:var(--mut);font-size:12px}.label,.columns{font-size:10.5px;letter-spacing:.11em;font-weight:700;color:var(--mut);text-transform:uppercase}.eyebrow{color:var(--gold);margin-bottom:6px}
input,select,button,textarea,a{font:inherit;font-size:13px;color:inherit;max-width:100%;border:1px solid var(--line);background:var(--raised);border-radius:8px;padding:9px 13px}
button,a,summary{cursor:pointer;font-weight:600;text-decoration:none}button:hover,a:hover{border-color:var(--blue)}button:disabled{opacity:.5;cursor:wait}
.primary{color:white;background:#285fce;border-color:#4078e4}.primary:hover{background:#346fe6}
:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
.live:before,.online:before{content:"";display:inline-block;width:6px;height:6px;border-radius:100%;background:var(--green);box-shadow:0 0 0 3px #52d8a518;margin-right:8px}
#inbox{padding:15px 20px;margin:18px 0 12px}#threads:empty:after{content:"No messages yet.";color:var(--mut);font-size:13px}
.cards{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.cards section{padding:15px 17px}.cards b{display:block;font-size:27px;font-variant-numeric:tabular-nums}.cards section:first-child{background:linear-gradient(130deg,var(--raised),var(--panel))}
details{margin:12px 0 20px}summary{width:fit-content}details p{max-width:760px;margin:7px 0}
.member,.columns{display:grid;grid-template-columns:minmax(180px,1fr) 116px 100px 150px 343px;gap:14px;align-items:center;padding:16px 10px}
.columns{background:var(--raised);border-radius:8px;margin-top:16px;padding-block:9px}.columns span:last-child{text-align:right}
.member+.member,.line{border-top:1px solid var(--line)}.line{padding:12px 0}.line:first-child{border:0}
.id{flex-wrap:nowrap;font-size:13px}.id div,.line strong,.member>*{min-width:0;overflow-wrap:anywhere}.id small{display:block;margin-top:3px;font-size:11px}.avatar{background:var(--raised);color:var(--blue);display:grid;place-items:center;width:33px;height:33px;border-radius:50%;flex:none;font-weight:700}
.member .tools{gap:6px;justify-content:flex-end}.member button{padding:6px 10px;font-size:12px}.member .pill{justify-self:start}
progress{width:100%;height:4px;display:block;margin:5px 0;appearance:none;border:none;border-radius:6px;overflow:hidden;background:var(--raised);accent-color:var(--green)}
progress::-webkit-progress-bar{background:var(--raised)}progress::-webkit-progress-value{background:var(--green)}
#history{margin-top:16px}#history h2{margin-bottom:6px}#events{max-height:320px;overflow:auto}
#notice{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--raised);border:1px solid var(--line);border-radius:10px;padding:10px 16px;z-index:10;max-width:95vw;width:max-content}#notice:empty{display:none}
body.locked{display:grid;place-items:center;background:radial-gradient(ellipse at 50% 25%,var(--glow),transparent 75%),var(--bg)}
.locked:before{content:"";position:fixed;inset:0;background:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:56px 56px;opacity:.35;mask-image:linear-gradient(black,transparent);pointer-events:none}
#gate{width:min(450px,92vw);padding:32px;text-align:center;margin:22px auto;box-shadow:0 22px 95px #0003;border-radius:22px}
#gate .brand{justify-content:center}#gate .brand img{width:40px;height:40px}#gate .label{color:var(--blue);margin:18px 0 8px}#gate h1{font-size:26px}
#gate p{color:var(--mut);margin:16px 0;font-size:14px}#gate .email{margin-top:16px}.steps{display:flex;gap:7px;margin:22px 0}
.steps span{flex:1;border-top:3px solid var(--line);padding-top:8px;font-size:12px;color:var(--mut);font-weight:600}.steps .lit{color:var(--blue);border-color:currentColor}
#gate .primary{width:100%;padding:13px;font-size:14px}#gate small{display:block;margin:12px 0}
.plain{color:var(--blue);background:none;border-color:transparent}
dialog{width:min(510px,94vw);max-height:88svh;overflow:auto;background:var(--panel)}dialog::backdrop{background:#030813a8;backdrop-filter:blur(5px)}
#thread{width:min(680px,94vw);margin:auto}#thread h2,#detail h2{overflow-wrap:anywhere;max-width:85%}
#chat{display:flex;flex-direction:column;overflow:auto;height:42svh;gap:10px;margin:15px 0;padding-right:6px}
.bubble{background:var(--raised);padding:10px 14px;border-radius:12px;max-width:85%;align-self:flex-start;overflow-wrap:anywhere;white-space:pre-wrap}
.bubble.mine{align-self:flex-end;background:color-mix(in srgb,var(--blue) 16%,var(--panel))}.bubble time{display:block;font-size:11px;margin-top:4px}
textarea{width:100%;resize:vertical;margin-bottom:6px}#chat:empty:before{content:"Start a private conversation.";color:var(--mut);margin:auto}#detail p{margin:14px 0}
@media(max-width:1080px){.columns{display:none}.member{grid-template-columns:minmax(0,1fr) auto auto;padding:16px 0}.member .tools{grid-column:2/-1}.cards{gap:7px}.cards section{padding:12px}}
@media(max-width:740px){
main{padding-top:14px;width:93%}header{margin-bottom:22px}.brand{font-size:15px;gap:7px}.brand img{width:27px;height:27px}
section,#inbox{padding:14px}.tools{gap:6px}header a,button,a{font-size:12px;padding:9px}.cards{grid-template-columns:1fr 1fr}.cards section:last-child{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between}.cards b{font-size:23px}
#filter{display:grid;grid-template-columns:minmax(0,1fr) auto;width:100%}input,textarea,select{font-size:16px;min-width:0;padding:9px}
.member{grid-template-columns:minmax(0,1fr) auto;gap:10px}.member .pill{grid-area:1/2}.member .tools{grid-column:1/-1;justify-content:flex-start}.member button{min-height:38px}.member .stats{grid-area:2/1}.member .muted{max-width:105px}.member .muted:not(.online):before{content:"Last active";display:block;font-weight:600}
#gate{padding:24px 18px}#gate h1{font-size:23px}#gate .brand{font-size:18px}.line strong{flex:1}.line time{font-size:11px}
}
</style></head>
<body class="locked">
<section id="gate"><div class="brand"><img src="/assets/skew.svg" alt="">SKEW</div>
<div class="label">Private academy · By approval</div>
<h1 id="headline">Checking your access…</h1><div id="gateBody" hidden>
<div class="email" id="email"></div>
<div class="steps"><span class="lit">1 · Request</span><span id="step">2 · Approval</span><span>3 · Academy</span></div>
<p id="explain"></p><button class="primary" id="request">Request access</button>
<small id="hint"></small><button class="plain" id="check">Check status</button>
</div><a class="plain" href="/cdn-cgi/access/logout">Sign out</a></section>
<main hidden>
<header><div class="brand"><img src="/assets/skew.svg" alt="">SKEW <span class="tag" id="role">Admin</span></div>
<div class="tools"><a href="/">← Academy</a><a href="/cdn-cgi/access/logout">Sign out</a></div></header>
<div id="admin" hidden>
<div class="row"><div><div class="label eyebrow">Administration</div><h1>Member access</h1></div>
<div class="tools"><span class="email live" id="refreshTime">Auto · 15s</span><button id="refresh">Refresh</button><button id="copy" class="primary">Copy invite link</button></div></div>
<section id="inbox"><h2>Messages</h2><div id="threads"></div></section>
<div class="cards" id="metrics"></div>
<details><summary>How access and counters work</summary><p>Share the academy link. Students verify their email with a one-time code and request access. Only approved members can open lessons. Reject allows another request. Suspend and revoke block access until reinstated. Deletion permanently clears the guest’s progress and messages.</p><p>Online includes approved guests active in the last two minutes. Views count academy opens by listed guests. Lifetime counts all guest registrations, including deleted accounts. Lesson and quiz counts reflect each student’s saved progress.</p></details>
<section><div class="row"><h2 id="count">Members</h2><div class="tools" id="filter">
<input type="search" id="search" aria-label="Search by email" placeholder="Search by email">
<select id="status" aria-label="Filter by status"><option value="">All statuses</option><option value="pending">Pending</option><option value="active">Approved</option><option value="rejected">Rejected</option><option value="suspended">Suspended</option><option value="revoked">Revoked</option></select></div></div>
<div class="columns"><span>Member</span><span>Last active</span><span>Status</span><span>Learning progress</span><span>Actions</span></div><div id="members"></div></section>
<section id="history"><h2>Activity history</h2><div id="events"></div></section>
</div>
<section hidden id="thread"><div class="row"><h2 id="recipient"></h2><button id="close" hidden>Back</button></div>
<div id="chat" aria-live="polite"></div><form id="composer"><textarea rows="3" maxlength="1500" required aria-label="Message" placeholder="Write a message…"></textarea>
<div class="row"><small id="error" role="status"></small><button class="primary">Send message</button></div></form></section>
</main>
<dialog id="detail"><form method="dialog"><div class="row"><h2></h2><button>Close</button></div><div id="summary"></div></form></dialog>
<div role="status" id="notice"></div>
<script>
'use strict'
const $=selector=>document.querySelector(selector)
const node=(tag,text,cls)=>{
  const el=document.createElement(tag)
  if(text!=null)el.textContent=text
  if(cls)el.className=cls
  return el
}
const button=(label,action,cls)=>{
  const el=node('button',label,cls)
  el.onclick=async()=>{el.disabled=true;try{await action()}catch(e){warn(e)}finally{el.disabled=false}}
  return el
}
let me,data,target,noticeTimer,working=false,serial=0
const show=text=>{
  clearTimeout(noticeTimer)
  $('#notice').textContent=text
  noticeTimer=setTimeout(()=>$('#notice').textContent='',4500)
}
const warn=e=>show(e.message||'Please refresh and try again.')
const date=t=>t?new Date(t*1000).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):'—'
const labels={new:'New',requested:'Access requested',pending:'Pending',active:'Approved',suspended:'Suspended',revoked:'Revoked',rejected:'Rejected',deleted:'Deleted'}
async function api(path,body){
  const options={redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(12000)}
  if(body)Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,memberId:me.uid,email:me.email})})
  const r=await fetch(path,options)
  if(r.type==='opaqueredirect'||r.status===403){location.replace('/');throw Error('Checking your session…')}
  if(!r.ok)throw Error(r.status===409?'Status changed. Refreshing…':r.status===429?'Please wait a minute before sending more.':'Connection failed. Retrying…')
  return r.json()
}
function gate(){
  const pending=me.status==='pending', retry=me.status==='rejected'
  const requestable=me.status==='new'||retry
  $('#email').textContent=me.email
  $('#gateBody').hidden=false
  $('#step').classList.toggle('lit',!requestable)
  $('#headline').textContent=({new:'Request access to Skew',pending:'Awaiting owner approval',rejected:'Request declined',suspended:'Access suspended',revoked:'Access revoked'})[me.status]
  $('#explain').textContent=requestable?'Send your verified email to the academy owner for approval. The owner can see your lesson and quiz counts. Your notes stay private.':pending?'Your request is with the academy owner. Skew will open automatically once you’re approved.':'The owner must reinstate your access before you can return to the academy.'
  $('#request').hidden=!requestable
  $('#request').textContent=retry?'Request again':'Request access'
  $('#hint').textContent=pending?'✓ Access requested · Checking every 15 seconds':requestable?'Already approved with another email? Sign out to switch.':'Check again after contacting the owner.'
  $('#check').hidden=requestable
}
$('#request').onclick=async()=>{
  $('#request').disabled=true
  try{await api('/access/request',{})}catch(e){warn(e)}finally{$('#request').disabled=false;await refresh()}
}
$('#copy').onclick=async()=>{
  const url=location.origin+'/'
  try{await navigator.clipboard.writeText(url);show('Academy invite link copied')}catch{prompt('Copy the academy invite link',url)}
}
const online=m=>m.status==='active'&&data.now-m.seen<120
function render(){
  const members=data.members
  const metrics=[['Online now',members.filter(online).length,'good'],['Academy views',members.reduce((n,m)=>n+m.views,0)],['Lifetime guests',data.lifetime],['Approved',members.filter(m=>m.status==='active').length],['Pending requests',members.filter(m=>m.status==='pending').length,'pending']]
  $('#metrics').replaceChildren(...metrics.map(([k,v,c])=>{
    const el=node('section')
    el.append(node('span',k,'label'),node('b',v,c))
    return el
  }))
  $('#threads').replaceChildren(...members.filter(m=>m.latest&&m.status==='active').sort((a,b)=>b.latest-a.latest).map(m=>{
    const line=node('div',null,'line')
    line.append(node('strong',m.email),node('time',date(m.latest)),button(m.unread?m.unread+' unread · Reply':'Open',()=>openThread(m),m.unread?'good':''))
    return line
  }))
  $('#events').replaceChildren(...data.events.map(e=>{
    const line=node('div',null,'line')
    line.append(node('strong',e.email||'Deleted member'),node('span',labels[e.action],'pill '+e.action),node('time',date(e.at)))
    return line
  }))
  if(!data.events.length)$('#events').append(node('small','New requests and access changes will appear here.'))
  renderMembers()
}
function renderMembers(){
  if(!data)return
  const filter=$('#search').value.trim().toLowerCase(),status=$('#status').value
  const list=data.members.filter(m=>m.email.includes(filter)&&(!status||m.status===status))
  $('#count').textContent='Members · '+list.length
  $('#members').replaceChildren(...list.map(m=>{
    const row=node('div',null,'member'),id=node('div',null,'id'),name=node('div')
    name.append(node('strong',m.email),node('small','Requested '+date(m.created)))
    id.append(node('span',m.email[0].toUpperCase(),'avatar'),name)
    const stats=node('div',null,'stats'),bar=node('progress')
    bar.max=88;bar.value=m.lessons;bar.setAttribute('aria-label','Lessons completed')
    stats.append(node('small',m.lessons+' / 88 lessons'),bar,node('small',m.quizzes+' quizzes'))
    const tools=node('div',null,'tools')
    tools.append(button('View',()=>detail(m)))
    if(m.status==='active')tools.append(button('Message',()=>openThread(m)))
    const options={pending:['Approve','Reject'],active:['Suspend','Revoke'],rejected:['Reinstate','Delete'],suspended:['Reinstate','Revoke','Delete'],revoked:['Reinstate','Delete']}
    for(const label of options[m.status])tools.append(button(label,()=>change(m,label),/Approve|Reinstate/.test(label)?'good':'danger'))
    row.append(id,node('div',online(m)?'Online':date(m.seen),online(m)?'online muted':'muted'),node('span',labels[m.status],'pill '+m.status),stats,tools)
    return row
  }))
  if(!list.length)$('#members').append(node('p',data.members.length?'No matching members.':'No requests yet. Copy the invite link to invite your first student.','line muted'))
}
function detail(m){
  $('#detail h2').textContent=m.email
  $('#summary').replaceChildren(...[labels[m.status]+' · Requested '+date(m.created),'Last active · '+date(m.seen),m.views+' academy views',m.lessons+' of 88 lessons completed · '+m.quizzes+' quizzes attempted'].map(s=>node('p',s)))
  $('#detail').showModal()
}
async function change(m,label){
  const action=label.toLowerCase(),body={uid:m.uid,version:m.version,action}
  if(action==='delete'){
    body.confirm=prompt('Permanently delete '+m.email+', their progress and messages? Type CONFIRM to delete.')
    if(body.confirm!=='CONFIRM')return
  }else if(!confirm(label+' access for '+m.email+'?'))return
  try{await api('/admin/'+(action==='delete'?'delete':'change'),body);show('Member updated')}finally{await refresh()}
}
function openThread(m){
  target=m
  $('#admin').hidden=true
  $('#thread').hidden=false
  $('#recipient').textContent=me.owner?m.email:'Message the academy owner'
  $('#close').hidden=!me.owner
  $('#chat').replaceChildren()
  $('textarea').value=''
  $('#error').textContent=''
  return loadThread()
}
async function loadThread(body){
  const id=++serial
  const rows=await api('/messages/'+(body?'send':'read'),{uid:target.uid,body})
  if(id!==serial)return
  const chat=$('#chat'),end=chat.scrollHeight-chat.scrollTop-chat.clientHeight<30
  chat.replaceChildren(...rows.map(msg=>{
    const el=node('div',msg.body,'bubble'+((msg.sender==='owner')===me.owner?' mine':''))
    el.append(node('time',date(msg.at)))
    return el
  }))
  if(end||body)chat.scrollTop=chat.scrollHeight
}
$('#composer').onsubmit=async e=>{
  e.preventDefault()
  const field=$('textarea'),body=field.value.trim()
  if(!body)return
  field.disabled=$('#composer button').disabled=$('#close').disabled=true
  try{await loadThread(body);field.value='';$('#error').textContent=''}catch(e){$('#error').textContent=e.message}
  finally{field.disabled=$('#composer button').disabled=$('#close').disabled=false}
}
$('#close').onclick=()=>{
  target=null;serial++;$('#thread').hidden=true;$('#admin').hidden=false;refresh()
}
async function refresh(){
  if(working)return
  working=true
  try{
    const next=await api('/access/status')
    if(me&&(me.email!==next.email||me.status==='active'&&me.uid!==next.uid))return location.replace('/')
    me=next
    if(me.status!=='active'){
      if(!$('#gate').hidden)return gate()
      return location.replace('/')
    }
    if(!['/admin','/messages'].includes(location.pathname))return location.replace('/'+location.hash)
    if(me.owner&&location.pathname!=='/admin')return location.replace('/admin')
    $('#gate').hidden=true
    $('main').hidden=false
    document.body.className=''
    if(target){
      if(!me.owner)await api('/access/presence',{})
      if(!$('textarea').disabled)await loadThread()
      return
    }
    if(!me.owner){
      $('#role').textContent='Messages'
      document.title='Skew · Messages'
      await openThread(me)
      return
    }
    data=await api('/admin/read')
    $('#refreshTime').textContent='Auto · 15s'
    $('#admin').hidden=false
    render()
  }catch(e){$('#refreshTime').textContent='Retrying…';warn(e)}finally{working=false}
}
$('#search').oninput=renderMembers
$('#status').onchange=renderMembers
$('#refresh').onclick=$('#check').onclick=refresh
try{document.documentElement.dataset.theme=localStorage.getItem('nq_cockpit_theme_v3')||'institutional'}catch{}
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
refresh()
setInterval(()=>{if(!document.hidden)refresh()},15000)
</script></body></html>`
