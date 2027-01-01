// Shared by the academy sidebar and both owner dashboards. No navigation or third-party frames.
export const chat=String.raw`
function openMemberChat({title,site,owner,request,closed,readOnly=false}){
  if(document.getElementById('desk-chat'))return
  const box=document.createElement('dialog')
  box.id='desk-chat'
  box.setAttribute('aria-labelledby','desk-title')
  box.innerHTML='<div class="dc-top"><div><small></small><h2 id="desk-title"></h2></div><button type="button" aria-label="Close messages">×</button></div><div class="dc-stream" role="log" aria-label="Messages"></div><form><textarea rows="3" required aria-label="Message" placeholder="Write a message…"></textarea><div class="dc-bottom"><span role="status"></span><button type="submit">Send message</button></div></form>'
  const style=document.createElement('style')
  style.textContent='#desk-chat{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(530px,94vw);max-width:94vw;max-height:92dvh;padding:0;border:1px solid var(--border,var(--line));border-radius:18px;box-shadow:0 20px 90px #0005;background:var(--card,var(--panel));color:var(--fg,var(--ink));font:14px/1.5 system-ui;text-align:left;overflow:auto;backdrop-filter:blur(28px)}'+
  '#desk-chat::backdrop{background:#030916aa;backdrop-filter:blur(5px)}#desk-chat .dc-top,#desk-chat .dc-bottom{display:flex;align-items:center;justify-content:space-between;gap:14px}#desk-chat .dc-top{padding:16px 20px;border-bottom:1px solid var(--border,var(--line))}#desk-chat .dc-top div{min-width:0}#desk-chat small{color:var(--primary,var(--blue));font:700 11px/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}#desk-chat h2{font:650 17px/1.4 system-ui;color:inherit;overflow-wrap:anywhere;margin:4px 0 0}'+
  '#desk-chat .dc-stream{height:min(42dvh,380px);overflow:auto;overscroll-behavior:contain;padding:18px;display:flex;flex-direction:column;gap:10px}#desk-chat article{align-self:flex-start;max-width:86%;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:13px 13px 13px 3px;padding:10px 13px;background:var(--card-2,var(--raised));border:1px solid var(--border,var(--line))}#desk-chat article.dc-mine{align-self:flex-end;border-radius:13px 13px 3px;background:color-mix(in srgb,var(--primary,var(--blue)) 16%,transparent)}#desk-chat time{display:block;font-size:11px;margin-top:4px;color:var(--muted,var(--mut))}'+
  '#desk-chat form{padding:14px 18px 18px;border-top:1px solid var(--border,var(--line))}#desk-chat textarea{box-sizing:border-box;width:100%;display:block;margin:0 0 10px;padding:11px;border-radius:10px;border:1px solid var(--border,var(--line));font:16px/1.4 system-ui;background:var(--card-2,var(--raised));color:inherit;resize:vertical}#desk-chat button{background:#285fce;border:0;border-radius:9px;color:white;padding:10px 15px;font:600 13px/1.5 system-ui;white-space:nowrap;cursor:pointer}#desk-chat .dc-top button{background:transparent;font-size:22px;padding:4px 11px;color:inherit}#desk-chat span,#desk-chat p{font-size:12px;color:var(--muted,var(--mut));margin:auto}#desk-chat button:disabled{opacity:.55}'
  box.append(style)
  const q=s=>box.querySelector(s),stream=q('.dc-stream'),draft=q('textarea'),feedback=q('span')
  q('small').textContent=site+' · Private messages'
  q('h2').textContent=title
  draft.maxLength=site==='Kairo'?2000:1500
  const submit=q('form button')
  let busy=false,after=0,rows=[],sending=false,last='',token,previous=''
  if(readOnly){draft.hidden=true;draft.style.display='none';submit.hidden=true}
  function paint(){
    const key=rows.length+'-'+(rows.at(-1)?.id||0)
    if(last===key)return
    const down=!last||sending||stream.scrollHeight-stream.scrollTop-stream.clientHeight<50
    last=key
    stream.replaceChildren(...rows.map(row=>{
      const line=document.createElement('article'),stamp=document.createElement('time')
      if((row.sender==='owner'||row.sender===1)===owner)line.className='dc-mine'
      const at=typeof row.at==='string'?row.at.replace(' ','T')+'Z':row.at*1000
      stamp.textContent=new Date(at).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})
      line.textContent=row.body
      line.append(stamp)
      return line
    }))
    if(!rows.length){
      const empty=document.createElement('p')
      empty.textContent=owner?'Start a private conversation.':'Send a question directly to the Skew admin.'
      stream.append(empty)
    }
    if(down)stream.scrollTop=stream.scrollHeight
  }
  async function update(body){
    if(busy||!box.open)return
    busy=true
    if(body){
      sending=true
      draft.disabled=submit.disabled=true
      if(body!==previous){token=crypto.randomUUID();previous=body}
      feedback.textContent='Sending…'
    }
    try{
      for(let i=0;i<8&&box.open;i++){
        const send=body&&i===0
        const data=await request(send?'send':'read',send?{body,after,nonce:token}:{after})
        if(!box.open)return
        if(send){draft.value='';previous=''}
        if(Array.isArray(data)){rows=data;break}
        if(!data.rows.length)break
        rows.push(...data.rows);after=rows.at(-1).id
      }
      paint()
      feedback.textContent=readOnly?'Read only while suspended':site+' · Private'
    }catch(e){feedback.textContent=e.message||'Unable to connect. Please retry.'}
    finally{busy=false;sending=false;draft.disabled=submit.disabled=false}
  }
  q('form').onsubmit=async e=>{
    e.preventDefault()
    if(readOnly||sending||!draft.value.trim())return
    while(busy&&box.open)await new Promise(resolve=>setTimeout(resolve,80))
    if(!sending&&draft.value.trim())update(draft.value.trim())
  }
  const close=()=>{if(!sending&&(!draft.value.trim()||confirm('Discard your unsent message?')))box.close()}
  q('.dc-top button').onclick=close
  box.oncancel=e=>{e.preventDefault();close()}
  document.body.append(box)
  box.showModal()
  const timer=setInterval(()=>{if(!document.hidden)update()},8000)
  box.onclose=()=>{clearInterval(timer);box.remove();closed?.()}
  update()
}
`
