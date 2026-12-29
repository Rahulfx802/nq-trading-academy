// Only fixed futures symbols are accepted. Keep exchange time separate from poll time.
export async function quote(id, request=fetch) {
  const symbol=id.toUpperCase()+'=F'
  let error
  for(const host of ['query1','query2']){
    try {
      const url='https://'+host+'.finance.yahoo.com/v8/finance/chart/'+encodeURIComponent(symbol)+'?interval=1m&range=1d'
      const res=await request(url,{signal:AbortSignal.timeout(4500),headers:{Accept:'application/json'}})
      if(!res.ok)throw Error('HTTP '+res.status)
      const meta=(await res.json()).chart?.result?.[0]?.meta
      const observed=meta?.regularMarketTime*1000
      const value=meta?.regularMarketPrice
      if(meta?.symbol!==symbol || !Number.isFinite(value)||value<=0||!Number.isSafeInteger(observed)||
         observed<1e12||observed>Date.now()+60000)throw Error('Invalid quote')
      return {value,observed}
    } catch(e){if(e.message==='HTTP 429')throw e;error=e.message}
  }
  throw Error(error)
}
export async function futures(db,force=false){
  const read=async()=> (await db.prepare('SELECT * FROM futures_quotes').all()).results
  const rows=await read()
  let snapshot
  async function fallback(id) {
    snapshot??=fetch('https://raw.githubusercontent.com/Rahulfx802/nq-trading-academy/macro-data/macro-snapshot.json?t='+Math.floor(Date.now()/60000),
      {signal:AbortSignal.timeout(3000)}).then(r=>r.json())
    const item=(await snapshot).series[id]
    const value=item.points.at(-1)[1], observed=Date.parse(item.as_of)
    if(item.symbol!==id.toUpperCase()+'=F'||!Number.isFinite(value)||value<=0||!Number.isFinite(observed)||observed>Date.now()+60000)throw Error('Invalid snapshot')
    return {value,observed}
  }
  await Promise.all(['nq','es'].map(async id=>{
    const old=rows.find(r=>r.id===id)
    if(old && Date.now()-old.checked<(force?10000:60000))return
    const checked=Date.now()
    let q, error=null
    // Respect provider throttling across devices and scheduled requests.
    const until=Number(old?.error?.split('|')[1])||0
    if(checked<until)error=old.error
    else try {q=await quote(id)} catch(e){
      error=e.message==='HTTP 429'?'Rate limited|'+(checked+900000):e.message.slice(0,90)
    }
    if(!q)try {q=await fallback(id)}catch{}

    await db.prepare(`INSERT INTO futures_quotes(id,value,observed,checked,error) VALUES(?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET
        value=CASE WHEN excluded.observed>=coalesce(observed,0) THEN excluded.value ELSE value END,
        observed=max(coalesce(observed,0),coalesce(excluded.observed,0)),
        checked=excluded.checked,error=excluded.error WHERE excluded.checked>=checked`)
      .bind(id,q?.value??null,q?.observed??null,checked,error).run()
  }))
  return read()
}
