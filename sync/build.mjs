import {chat} from './chat.mjs'
import {cpSync,readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
for(const name of readdirSync('.')) {
  if(['assets','lessons','macro-bootstrap.json'].includes(name)||/\.(css|js)$/.test(name))
    cpSync(name,'dist/'+name,{recursive:true})
}
writeFileSync('dist/account.js',readFileSync('sync/client.js','utf8').replace('/* CHAT */',()=>chat))
function transform(name,changes) {
  let text=readFileSync(name,'utf8')
  for(const [from,to] of changes) {
    const next=text.replace(from,to)
    if(next===text)throw Error('Expected academy markup changed in '+name+' at '+from)
    text=next
  }
  writeFileSync('dist/'+name,text)
}
transform('index.html',[
  ['src="macro-monitor.js"','src="macro-monitor.js?v=market3"'],
  ['Progress saved locally.','<span id="sync-status" role="status">Loading Skew account…</span>'],
  ['Progress saved on this device.','Progress follows your signed-in account.'],
  ['<script src="app.js','<!--ACADEMY_STATE--><script src="/account.js"></script>\n<script src="app.js'],
  [/(src="(?:app|platform|phase3-learning)\.js)[^"]*"/g,'$1?v=account-sync3"']
])
const storage=[/localStorage\./g,'window.academyStore.']
transform('app.js',[storage,['window.academyStore.setItem(K_DONE, JSON.stringify(done));','if (Object.keys(done).length) window.academyStore.setItem(K_DONE, JSON.stringify(done));']])
transform('platform.js',[storage,
  ['Progress is saved only in this browser.','Progress syncs across your devices.'],
  ['on this device?', 'on all devices? A backup will download first.'],
  ["['nq_lab_bookmarks', 'nq_lab_recent', 'nq_lab_quiz', 'nq_lab_days', 'nq_cockpit_done_v2'", "window.academyStore.export();\n      ['nq_lab_bookmarks', 'nq_lab_recent', 'nq_lab_quiz', 'nq_lab_days', 'nq_cockpit_done_v2'"],
  ['location.reload();','window.academyStore.reload();']
])
transform('phase3-learning.js',[storage,
  ['Auto-saved in this browser','Saved to your account when online'],
  [' Works offline across devices.',''],
  [/const payload = \{[\s\S]*?URL.revokeObjectURL\(url\);/,'window.academyStore.export();'],
  [/Object.entries\(data.keys\)[\s\S]*?650\);/,'window.academyStore.restore(data.keys);']
])
