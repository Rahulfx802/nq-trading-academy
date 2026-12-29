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
    } catch(e){error=e.message}
  }
  throw Error(error)
}
export async function futures(db,force=false){
  const read=async()=> (await db.prepare('SELECT * FROM futures_quotes').all()).results
  const rows=await read()
  await Promise.all(['nq','es'].map(async id=>{
    const old=rows.find(r=>r.id===id)
    if(old && Date.now()-old.checked<(force?10000:60000))return
    const checked=Date.now()
    let q, error=null
    try {q=await quote(id)} catch(e){error=e.message.slice(0,90)}
    await db.prepare(`INSERT INTO futures_quotes(id,value,observed,checked,error) VALUES(?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET
        value=CASE WHEN excluded.observed>=coalesce(observed,0) THEN excluded.value ELSE value END,
        observed=max(coalesce(observed,0),coalesce(excluded.observed,0)),
        checked=excluded.checked,error=excluded.error WHERE excluded.checked>=checked`)
      .bind(id,q?.value??null,q?.observed??null,checked,error).run()
  }))
  return read()
}
