(() => {
  const state = JSON.parse(document.getElementById('academy-state').textContent)
  const keys = ('nq_cockpit_done_v2 nq_cockpit_done_v3 nq_cockpit_chk_v2 nq_cockpit_best_v2 nq_lab_bookmarks nq_lab_recent nq_lab_quiz nq_lab_days nq_p3_notes nq_p3_quiz_history nq_p3_flashcards nq_p3_fc_history nq_p3_goals nq_p3_flash_reset_backup nq_desk_v1').split(' ')
  const status = document.getElementById('sync-status')
  const cache = 'academy.pending.' + (state.storageKey||state.email)
  let {data,rev} = state
  let dirty=false, saving=false, stopped=false, timer, reload=false
  function message(s,warning=false) {
    status.textContent = s
    status.style.cssText = warning ? 'position:fixed;bottom:8px;left:5%;width:90%;background:#542408;color:white;padding:12px;z-index:99999' : ''
  }
  function backup(values) {
    const a = document.createElement('a')
    a.download = 'skew-backup-'+Date.now()+'.json'
    a.href = URL.createObjectURL(new Blob([JSON.stringify({keys:values})],{type:'application/json'}))
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }
  function conflict(values) {
    stopped=true
    message('Cloud progress changed. Save a copy of your edits before reloading. ',true)
    const btn=document.createElement('button')
    btn.textContent='Download edits and reload'
    btn.onclick=()=>{
      backup(values)
      if (confirm('Check the download finished. Reload the cloud version?')) {
        localStorage.removeItem(cache)
        location.reload()
      }
    }
    status.append(btn)
  }
  function pending() {
    return JSON.stringify({email:state.email,memberId:state.memberId,rev,data})
  }
  function changed() {
    dirty=true
    if(stopped)return
    try { localStorage.setItem(cache,pending()) } catch {}
    message('Saving…')
    clearTimeout(timer)
    timer=setTimeout(flush,250)
  }
  async function flush() {
    if(saving || stopped || !dirty)return
    saving=true
    const body=pending()
    try {
      const response=await fetch('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json'},body,
        redirect:'error',keepalive:new Blob([body]).size<60000,signal:AbortSignal.timeout(12000)})
      if(response.status===409 || response.status===403)return conflict(data)
      if(!response.ok)throw Error()
      const result=await response.json()
      if(result.rev!==rev+1)throw Error()
      dirty=body!==pending()
      rev=result.rev
      if(dirty)changed()
      else {
        try { if(localStorage.getItem(cache)===body)localStorage.removeItem(cache) } catch {}
        message('Saved to your account')
        if(reload)location.reload()
      }
    } catch {
      message('Not synced. Keep this tab open. Check connection or sign in again in a separate tab. Retrying…',true)
      timer=setTimeout(flush,10000)
    } finally { saving=false }
  }
  message('Account progress loaded')
  try {
    const draft=JSON.parse(localStorage.getItem(cache))
    if(draft && draft.email===state.email) {
      if(draft.rev===rev){data=draft.data;changed()}
      else if(JSON.stringify(draft.data)===JSON.stringify(data))localStorage.removeItem(cache)
      else conflict(draft.data)
    } else if(state.migrate && !rev) {
      const old={}
      for(const k of keys) {
        const raw=localStorage.getItem(k)
        if(raw!==null)old[k]=JSON.parse(raw)
      }
      if(Object.keys(old).length && confirm('Copy existing learning progress from this browser to '+state.email+'? The original will stay here.')) {
        data=old
        changed()
      }
    }
  } catch {message('Could not read browser backup. Original storage retained.',true)}
  const localKey = k => !state.owner && state.memberId && k.startsWith('nq_explain_v1_') ? state.memberId+'.'+k : k
  window.academyStore={
    isOwner:state.owner===true,
    canSave(k,value){return !stopped && JSON.stringify({...data,[k]:value}).length<865000},
    getItem(k){return keys.includes(k)?JSON.stringify(data[k])??null:localStorage.getItem(localKey(k))},
    setItem(k,v){
      if(!keys.includes(k))return localStorage.setItem(localKey(k),v)
      if(JSON.stringify(data[k])===String(v))return
      data[k]=JSON.parse(v)
      changed()
    },
    removeItem(k){
      if(!keys.includes(k))return localStorage.removeItem(localKey(k))
      delete data[k]
      changed()
    },
    export(){backup(data)},
    restore(values){
      if(!values || !Object.keys(values).length || Object.keys(values).some(k=>!keys.includes(k)))throw Error()
      if(!confirm('Replace matching account records on all devices? A backup will download first.'))return
      backup(data)
      Object.assign(data,values)
      changed()
      this.reload()
    },
    reload(){if(!dirty)return location.reload();reload=true;flush()}
  }
  /* CHAT */
  if(state.memberId){
    const links=document.createElement('div')
    links.style.cssText='display:flex;gap:10px;justify-content:space-between;margin-top:9px'
    const item=(text,href)=>{
      const link=document.createElement('a')
      link.textContent=text
      link.href=href
      link.style.cssText='color:var(--fg);font:600 12px/1.5 system-ui;padding:5px 0'
      links.append(link)
      return link
    }
    const title=state.owner?'Member admin':'Messages'
    const inbox=item(title,state.owner?'/admin':'/messages')
    item('Sign out','/cdn-cgi/access/logout')
    document.querySelector('.brand-meta').append(links)
    async function presence(visit=false){
      if(document.hidden)return
      try{
        const r=await fetch('/access/presence',{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({memberId:state.memberId,email:state.email,visit})})
        if(r.status===403||r.type==='opaqueredirect'){
          stopped=true
          dirty=false
          document.body.replaceChildren()
          return location.replace('/')
        }
        if(r.ok){
          const {unread}=await r.json()
          inbox.textContent=title+(unread?' ('+unread+')':'')
        }
      }catch{}
    }
    if(!state.owner){
      const openMessages=()=>openMemberChat({
        site:'Skew',title:'Message the admin',owner:false,closed:()=>presence(),
        async request(op,data){
          const r=await fetch('/messages/'+op,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(12000),
            headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,memberId:state.memberId,email:state.email})})
          if(!r.ok){
            if(r.status===403||r.type==='opaqueredirect')presence()
            throw Error(r.status===429?'Please wait a minute.':'Unable to connect. Please retry.')
          }
          inbox.textContent=title
          return r.json()
        }
      })
      inbox.onclick=e=>{e.preventDefault();openMessages()}
      const url=new URL(location.href)
      if(url.searchParams.get('messages')==='open'){
        url.searchParams.delete('messages')
        history.replaceState(history.state,'',url)
        openMessages()
      }
    }
    presence(true)
    setInterval(()=>presence(),60000)
    document.addEventListener('visibilitychange',()=>presence())
    addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
  }
  addEventListener('online',flush)
  addEventListener('pagehide',flush)
  addEventListener('beforeunload',e=>{if(dirty&&!reload){e.preventDefault();e.returnValue=true}})
  document.addEventListener('visibilitychange',async()=>{
    if(document.hidden)return flush()
    if(dirty||stopped)return
    try {
      const r=await fetch('/api/progress',{redirect:'error',cache:'no-store'})
      const current=await r.json()
      if(!dirty && (current.email!==state.email || current.rev!==rev))location.reload()
    } catch {message('Could not check for newer progress. Refresh when connected.',true)}
  })
})()
