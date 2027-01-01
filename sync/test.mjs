import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {profile} from './profile.mjs'
const sqlite=new DatabaseSync(':memory:')
sqlite.exec('CREATE TABLE learning (email TEXT PRIMARY KEY, rev INTEGER, data TEXT, previous TEXT)')
const db={prepare(sql){
  const stmt=sqlite.prepare(sql)
  let args=[]
  return {
    bind(...values){args=values;return this},
    run(){return {meta:stmt.run(...args)}},
    first(){return stmt.get(...args)}
  }
}}
test('account separation, mobile read, stale writes and reset recovery',async()=>{
  const email='a@example.com'
  const other='b@example.com'
  const data={nq_cockpit_done_v3:{m1:true},nq_p3_notes:{m1:'test'}}
  const first={email,rev:0,data}
  assert.equal((await profile(db,email,first)).status,200)
  assert.deepEqual((await profile(db,email)).data,data)
  assert.deepEqual((await profile(db,other)).data,{})
  assert.equal((await profile(db,other,first)).status,403)
  assert.equal((await profile(db,email,first)).status,409)
  assert.equal((await profile(db,email,{email,rev:1,data:{}})).status,200)
  assert.equal((await profile(db,email,{...first,rev:1})).status,409)
  assert.deepEqual(JSON.parse(sqlite.prepare('SELECT previous FROM learning WHERE email=?').get(email).previous),data)
  assert.equal((await profile(db,email,{email,rev:2,data:{bad:1}})).status,400)
})
import {runInNewContext} from 'node:vm'
import {readFileSync} from 'node:fs'
const client=readFileSync('sync/client.js','utf8')
async function open(email,migrate=false) {
  const state=await profile(db,email)
  const store=new Map([['nq_cockpit_done_v3','{"m2":true}']])
  const status={style:{},append(){}}
  const events={}
  const window={}
  runInNewContext(client,{
    window,Blob,AbortSignal,confirm:()=>true,
    setTimeout:()=>1,clearTimeout(){},
    addEventListener:(k,v)=>events[k]=v,
    document:{addEventListener(){},getElementById:id=>id==='academy-state'?{textContent:JSON.stringify({...state,migrate})}:status},
    localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
    fetch:async(_,opts)=>{
      const result=await profile(db,email,JSON.parse(opts.body))
      return {ok:result.status===200,status:result.status,json:()=>result}
    }
  })
  return {api:window.academyStore,flush:events.online,store}
}
test('owner migration keeps original, phone loads lessons and syncs bookmarks back',async()=>{
  const email='owner@example.com'
  const desktop=await open(email,true)
  await desktop.flush()
  assert.equal(desktop.store.get('nq_cockpit_done_v3'),'{"m2":true}')
  const phone=await open(email)
  assert.equal(phone.api.getItem('nq_cockpit_done_v3'),'{"m2":true}')
  phone.api.setItem('nq_desk_v1','{"notes":[]}')
  phone.api.setItem('nq_lab_bookmarks','["m3"]')
  await phone.flush()
  assert.equal((await open(email)).api.getItem('nq_desk_v1'),'{"notes":[]}')
  assert.equal((await open('guest@example.com')).api.getItem('nq_desk_v1'),null)
  assert.equal((await open(email)).api.getItem('nq_lab_bookmarks'),'["m3"]')
  assert.equal((await open('guest@example.com')).api.getItem('nq_cockpit_done_v3'),null)
})
