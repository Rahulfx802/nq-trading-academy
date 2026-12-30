import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {futures,quote,SYMBOLS} from './futures.mjs'
const T=Date.parse('2026-12-30T02:35:00Z'), minute=60000
function database(){
  const sqlite=new DatabaseSync(':memory:')
  sqlite.exec('CREATE TABLE futures_quotes(id TEXT PRIMARY KEY,value REAL,observed INTEGER,checked INTEGER,error TEXT)')
  const db={prepare(sql){
    const stmt=sqlite.prepare(sql)
    let args=[]
    return {bind(...a){args=a;return this},run(){return {meta:stmt.run(...args)}},all(){return {results:stmt.all(...args)}}}
  },async batch(stmts){return stmts.map(s=>s.run())}}
  return db
}
function provider(now,{limited=false,broken=false,snapshot=true,wrong=false}={}){
  let calls=[]
  const fn=async url=>{
    calls.push(url)
    if(url.includes('raw.githubusercontent')){
      if(!snapshot)return new Response('',{status:503})
      const series=Object.fromEntries(Object.entries(SYMBOLS).map(([id,symbol])=>[id,{symbol:wrong&&id==='nq'?'ES=F':symbol,source:'Yahoo Finance',as_of:new Date(now-minute*2).toISOString(),points:[['2026-12-29',100]]}]))
      return Response.json({schema:1,series})
    }
    if(limited)return new Response('',{status:429,headers:{'Retry-After':'1200'}})
    if(broken)return new Response('',{status:503})
    const symbol=decodeURIComponent(new URL(url).pathname.split('/').at(-1))
    return Response.json({chart:{result:[{meta:{symbol,regularMarketPrice:101,regularMarketTime:Math.floor((now-1000)/1000)}}]}})
  }
  return {fn,calls}
}
test('GET is read-only; priority futures plus rotation covers all 15 in five minutes',async()=>{
  const db=database(), seen=new Set()
  for(let i=0;i<5;i++){
    const now=T+i*minute,{fn,calls}=provider(now)
    const result=await futures(db,true,fn,now)
    assert.equal(result.length,15)
    const direct=calls.filter(x=>x.includes('finance.yahoo'))
    assert.equal(direct.length,5)
    direct.forEach(url=>seen.add(decodeURIComponent(new URL(url).pathname.split('/').at(-1))))
    assert.ok(direct.some(x=>x.includes('NQ%3DF')))
    const repeat=provider(now+1000)
    await futures(db,true,repeat.fn,now+1000)
    await futures(db,false,repeat.fn,now+2000)
    assert.equal(repeat.calls.length,0)
  }
  assert.equal(seen.size,15)
})
test('a single 429 invokes global backoff, uses snapshots, honors Retry-After',async()=>{
  const db=database(), first=provider(T,{limited:true})
  const result=await futures(db,true,first.fn,T)
  assert.equal(first.calls.filter(x=>x.includes('finance.yahoo')).length,1)
  assert.equal(result.length,15)
  assert.equal(result.find(x=>x.id==='nq').observed,T-2*minute)
  const later=provider(T+minute)
  await futures(db,true,later.fn,T+minute)
  assert.equal(later.calls.filter(x=>x.includes('finance.yahoo')).length,0)
  const after=provider(T+21*minute)
  await futures(db,true,after.fn,T+21*minute)
  assert.equal(after.calls.filter(x=>x.includes('finance.yahoo')).length,5)
})
test('unknown/mismatched symbol, broken feeds, and stale observations never overwrite verified values',async()=>{
  const db=database(), first=provider(T)
  const result=await futures(db,true,first.fn,T)
  assert.equal(result.find(x=>x.id==='nq').value,101)
  const next=provider(T+minute,{broken:true,wrong:true})
  const after=await futures(db,true,next.fn,T+minute)
  assert.equal(after.find(x=>x.id==='nq').value,101)
  assert.equal(after.find(x=>x.id==='nq').observed,T-1000)
  await assert.rejects(quote('invalid',next.fn,T),/Unknown symbol/)
})
