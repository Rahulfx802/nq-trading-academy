// Explicit allowlist. No untrusted symbols or third-party API credentials.
export const SYMBOLS = Object.freeze({
  nq:'NQ=F', es:'ES=F', dxy:'DX-Y.NYB', usdjpy:'USDJPY=X', eurusd:'EURUSD=X',
  vix:'^VIX', vxn:'^VXN', move:'^MOVE', aapl:'AAPL', msft:'MSFT', nvda:'NVDA',
  amzn:'AMZN', mu:'MU', avgo:'AVGO', fxi:'FXI'
})
const ids=Object.keys(SYMBOLS)
const MINUTE=60000
const COOLDOWN=15*MINUTE
const SNAPSHOT='https://raw.githubusercontent.com/Rahulfx802/nq-trading-academy/macro-data/macro-snapshot.json'
const LEASE='__market_refresh'
const valid=(id,symbol)=>symbol===SYMBOLS[id]||(id==='usdjpy'&&symbol==='JPY=X')
const good=(value,observed,now)=>Number.isFinite(value)&&value>0&&Number.isSafeInteger(observed)&&observed>1e12&&observed<=now+MINUTE
export async function quote(id, request=fetch, now=Date.now()) {
  if(!Object.hasOwn(SYMBOLS,id))throw Error('Unknown symbol')
  const url='https://query1.finance.yahoo.com/v8/finance/chart/'+encodeURIComponent(SYMBOLS[id])+'?interval=1d&range=1d'
  const res=await request(url,{signal:AbortSignal.timeout(2500),headers:{Accept:'application/json','User-Agent':'Mozilla/5.0'}})
  if(!res.ok){
    const error=Error('HTTP '+res.status)
    if(res.status===429){
      const retry=res.headers.get('Retry-After')
      const delay=retry&&Number.isFinite(Number(retry))?Number(retry)*1000:Date.parse(retry||'')-now
      error.until=now+Math.max(COOLDOWN,Number.isFinite(delay)?delay:0)
    }
    throw error
  }
  const meta=(await res.json()).chart?.result?.[0]?.meta
  const observed=meta?.regularMarketTime*1000,value=meta?.regularMarketPrice
  if(!valid(id,meta?.symbol)||!good(value,observed,now))throw Error('Invalid quote')
  return {value,observed}
}
function fromSnapshot(snapshot,id,now){
  const item=snapshot?.schema===1&&snapshot.series?.[id]
  if(!item||item.source!=='Yahoo Finance'||!valid(id,item.symbol)||typeof item.as_of!=='string'||!item.as_of.includes('T'))return null
  const value=item.points?.at(-1)?.[1],observed=Date.parse(item.as_of)
  return good(value,observed,now)?{value,observed}:null
}
const read=async(db)=> (await db.prepare('SELECT id,value,observed,checked,error FROM futures_quotes').all()).results
const publicRows=rows=>rows.filter(r=>Object.hasOwn(SYMBOLS,r.id))
const saveSQL=`INSERT INTO futures_quotes(id,value,observed,checked,error) VALUES(?,?,?,?,?)
  ON CONFLICT(id) DO UPDATE SET
    value=CASE WHEN excluded.observed>=coalesce(observed,0) THEN excluded.value ELSE value END,
    observed=max(coalesce(observed,0),coalesce(excluded.observed,0)),
    checked=excluded.checked,error=excluded.error WHERE excluded.checked>=checked`

// GET is read-only. Cron and manual refresh share an atomic lease, so multiple
// open devices cannot amplify upstream requests. Prioritize futures and rotate
// the other 13 instruments over five minute slots; at most five quote calls/min.
export async function futures(db,refresh=false,request=fetch,now=Date.now()){
  const rows=await read(db)
  if(!refresh)return publicRows(rows)
  const lease=await db.prepare(`INSERT INTO futures_quotes(id,value,observed,checked,error)
    VALUES(?,NULL,NULL,?,NULL) ON CONFLICT(id) DO UPDATE SET checked=excluded.checked
    WHERE coalesce(checked,0)<=excluded.checked-55000`).bind(LEASE,now).run()
  if(!lease.meta.changes)return publicRows(rows)
  const byId=new Map(rows.map(r=>[r.id,r]))
  const priorBackoff=Math.max(0,...rows.map(r=>r.error?.startsWith('Rate limited|')?Number(r.error.split('|')[1])||0:0))
  const due=ids.slice(2).sort((a,b)=>(byId.get(a)?.checked||0)-(byId.get(b)?.checked||0)).slice(0,3)
  const selected=['nq','es',...due]
  const updates=new Map()
  let until=priorBackoff
  const snapshotPromise=(async()=>{
    try{
      const res=await request(SNAPSHOT+'?t='+Math.floor(now/MINUTE),{signal:AbortSignal.timeout(4500)})
      return res.ok?await res.json():null
    }catch{return null}
  })()
  if(now>=until){
    // A 429 applies to the provider as a whole; stop further batches as soon as throttling is reported.
    async function check(id){
      try{updates.set(id,{q:await quote(id,request,now),error:null})}
      catch(e){
        if(e.until){until=Math.max(until,e.until);return}
        updates.set(id,{q:null,error:String(e.message).slice(0,90)})
      }
    }
    await check(selected[0])
    if(now>=until)await Promise.all(selected.slice(1).map(check))
  }
  // Independently collected fallback. Only accept exact symbols and never
  // advance the observation timestamp merely because the check succeeded.
  const snapshot=await snapshotPromise
  const statements=[]
  for(const id of ids){
    const old=byId.get(id)
    const direct=updates.get(id)
    const fallback=fromSnapshot(snapshot,id,now)
    const q=direct?.q&&(!fallback||direct.q.observed>=fallback.observed)?direct.q:fallback
    const error=direct?.q?null:now<until?'Rate limited|'+until:direct?.error||'Awaiting quote poll'
    // Fallback can update all instruments at once; only write deselected
    // instruments if the fallback is newer. This keeps D1 usage low.
    const newer=q&&q.observed>(old?.observed||0)
    if(!selected.includes(id)&&!newer)continue
    const checked=selected.includes(id)?now:old?.checked||0
    statements.push(db.prepare(saveSQL).bind(id,q?.value??null,q?.observed??null,checked,error))
  }
  if(statements.length)await db.batch(statements)
  return publicRows(await read(db))
}
