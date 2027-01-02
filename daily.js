(() => {
'use strict';
const page=document.getElementById('page-daily');
const events=['CPI','Core CPI','PCE','Core PCE','PPI','NFP','ADP','JOLTS','Initial claims','ISM manufacturing','ISM services','FOMC','Treasury auction'];
const units=['% m/m','% m/m','% m/m','% m/m','% m/m','k jobs','k jobs','k openings','k claims','index','index','bp change','yield %'];
const chapters=window.courseNumbers;
const sections=[
 ['Rates & Fed','15 16 17 27 28','fed FedWatch outcome / probability %|u3 3M %|us2y 2Y %|us10y 10Y %|u30 30Y %|real10y TIPS 10Y %|sofr SOFR %|repo Repo / funding note','s2 2s10s bp|s3 3m10y bp|be 10Y breakeven %'],
 ['Dollar & risk','21 23 25 46 54','dxy DXY|vix VIX spot|vxn VXN spot|vx1 VIX futures · front|vx2 VIX futures · second|term VXN term / expiries|hy HY spread bp|ig IG spread bp|global Global indices / FX','curve VX curve'],
 ['NQ futures mechanics','4 7 8 6 69','nq NQ price|cash NDX cash|rate Funding %|div Dividend %|days Days to expiry|symbol Contract / roll|oh Overnight high|ol Overnight low|cashopen Cash open / prior close|globex Globex notes','basis Actual basis|fair Fair NQ · ACT/365|gap NQ vs fair'],
 ['Options & dealer estimates','47 48 50 51 52 53 55 56 57 58 59 60','wall GEX walls / levels|flip Flip / source & time|dex DEX / sign & units|charm Charm / vanna / expiry|rank IV rank %|pct IV percentile %|iv NQ proxy IV %|rv Matched realized %|skew Skew / RR|pin Pin risk / invalidation','move Expected move · NQ pts|vrp IV − RV · vol pts'],
 ['Volume Profile, VWAP & CVD','42 43 62 63 64 67 68 69 70 71 72','poc VPOC|vah VAH|val VAL|pdh Prior high|pdl Prior low|vpShape Profile shape and session|tpoc TPOC|ibhi IB high|iblo IB low|single Single prints or excess|av Anchored VWAP / time|cvd CVD reset / divergence|inv Overnight inventory|opening Opening type|accept Acceptance / rejection|absorb Absorption / exhaustion|ta Chart level / invalidation',''],
 ['Red-folder playbook & risk','36 37 63 74 75 84','budget Planned risk $|max Daily loss cap $|loss Loss used incl. open risk $|floor Floor room after open risk $|stop Stop points|slip Total slip ticks|fees Fees per round trip $|pnl Result net $','per Per contract|size Paper ceiling|r Net R'],
 ['Five-minute routine & journal','73 86 87 88','plan Base case / opposite case|invalid What disproves it?|reaction +5 / +15 min notes|after Post-market · What changed?|review Rule followed / next test|week Weekly event vs normal review','']
];

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const numKeys=new Set('u3 us2y us10y u30 real10y sofr dxy vix vxn vx1 vx2 hy ig nq cash rate div days oh ol rank pct iv rv poc vah val pdh pdl tpoc ibhi iblo budget max loss floor stop slip fees pnl'.split(' '));
const input=(id,label,type='text')=>`<input aria-label="${esc(label)}" data-key="${id}" type="${type}" ${type==='number'?'step="any"':'maxlength="160"'} autocomplete="off">`;
// The same guide serves all inputs that teach a single idea. Each chapter appears once per strip.
const fieldLinks = {
  '1':{29:'CPI · Core CPI',30:'PCE · Core PCE',33:'PPI · NFP · ADP',34:'JOLTS · claims',32:'ISM manufacturing and services',27:'FOMC',17:'Treasury auction',36:'Consensus, actual, surprise and Z-score',37:'Post-release response'},
  '2':{15:'sofr repo',16:'u3 us2y us10y u30 real10y s2 s3 be',28:'fed'},
  '3':{25:'dxy',46:'vix vxn',54:'vx1 vx2 curve',47:'term',23:'hy ig',22:'global'},
  '4':{4:'nq',6:'cash rate div days basis fair gap',7:'cashopen globex',8:'symbol',69:'oh ol'},
  '5':{56:'wall flip',55:'dex',59:'charm',52:'rank pct rv',50:'iv',51:'skew',60:'pin',47:'move',53:'vrp'},
  '6':{62:'poc vah val pdh pdl vpShape',67:'av',68:'cvd',69:'inv',64:'opening tpoc ibhi iblo single',63:'accept',71:'absorb',70:'ta'},
  '7':{74:'budget max loss floor stop per size',84:'slip fees',75:'pnl r'},
  '8':{73:'plan',88:'invalid',37:'reaction',86:'after',87:'review week'}
};
function guide(s,strip,fields='',outputs=''){
 const names=new Map([...pairs(fields),...pairs(outputs)]);
 const mapping=fieldLinks[strip];
 const wanted=new Set([...s.split(' '),...Object.keys(mapping)].map(n=>chapters[n]));
 const lessons=NQ.MODS.filter(m=>wanted.has(m.id));
 const refs=[...new Map(lessons.flatMap(m=>LAB.byId[m.id].refs).map(r=>[r[0],r])).values()];
 const links=lessons.map(m=>{
   const keys=mapping[m.num];
   const title=!keys?m.title:strip===1?keys:keys.split(' ').map(k=>names.get(k)).join(' · ');
   return `<div><button type="button" class="inline-link" data-open="${m.id}">${m.label} · ${esc(title)}</button><p class="small muted">${esc(LAB.byId[m.id].tutor.memory)}</p></div>`;
 });
 return `<details class="reading"><summary>Related lessons · Books and primary sources</summary>${links.join('')}${window.courseSources({refs})}</details>`;
}
const lists=['Lock the forecast, units, prior revisions and release time. Mark the pre-print range and risk limit.','At +5 min record 2Y, 10Y, DXY, VIX and NQ direction. Check spread and CVD coverage.','At +15 min compare two five-minute closes and volume beyond the level. Test acceptance with both closes and over half of volume beyond the level. A return inside suggests a failed break.','If evidence conflicts, record no decision. Apply the daily cap and check the account floor.'];
const field=(id,title)=>{return `<label>${esc(title)}${input(id,title,numKeys.has(id)?'number':'text')}<small data-time="${id}"></small></label>`;};
const pairs=s=>s?s.split('|').map(v=>[v.split(' ')[0],v.slice(v.indexOf(' ')+1)]):[];
const header=(n,t)=>`<h3><span>0${n}</span> ${esc(t)}</h3>`;
const routine='0–1 min · Verify events and contract. 1–2 · Read rates and dollar. 2–3 · Mark overnight range and value. 3–4 · Check volatility and dealer assumptions. 4–5 · Write both scenarios and the risk limit.';
const account=JSON.parse(document.getElementById('academy-state')?.textContent||'{}');
const profile=account.storageKey||account.email||'local';
const etDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date());
page.innerHTML=`<div class="daily-screen">
 <div class="dayhead"><div><span class="eyebrow">Skew · NQ · Session worksheet</span><h2>Daily Macro + NQ Dashboard</h2></div>
 <label>New York date <input type="date" id="dayDate" value="${etDate()}"></label>
 <button class="btn" id="loadMarket">Fill blanks from Market Monitor</button><button class="btn solid" id="dayPrint">Print one page</button></div>
 <p class="small muted" id="dailyStatus" role="status"></p>
 <p class="xs muted">Manual calendar · Choose a release and enter its ET time. Saved in this browser by date. Market Monitor imports show observation dates and can be delayed. Check matching times before interpreting spreads. All sizes are hypothetical.</p>
 <section class="card releases" id="eventWorksheet">${header(1,'Event & release calendar')}
 <div class="between"><p class="small muted">Add scheduled releases in ET. Forecast = pre-release consensus. Use the same units for actual. Use earlier surprises only.</p><button class="btn" id="addEvent">+ Release</button></div>
 <div class="dayTable"><table><thead><tr>${['Event','ET','Unit','Forecast','Actual','Prior mean','Prior SD','Prior n','Surprise','Z',''].map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody></tbody></table></div>
 <p class="xs muted">Surprise = actual − consensus. Z = (surprise − prior mean) / prior sample SD. For auctions enter the high yield and when-issued yield in %, with history in bp. For FOMC use a consistent target-bound change.</p>
 <nav class="cal-links"><a href="https://www.bls.gov/schedule/" target="_blank" rel="noopener">BLS</a> · <a href="https://www.bea.gov/news/schedule" target="_blank" rel="noopener">BEA</a> · <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm" target="_blank" rel="noopener">Fed</a> · <a href="https://treasurydirect.gov/auctions/upcoming/" target="_blank" rel="noopener">Treasury</a> · <a href="https://adpemploymentreport.com/" target="_blank" rel="noopener">ADP</a> · <a href="https://www.ismworld.org/supply-management-news-and-reports/reports/ism-report-on-business/" target="_blank" rel="noopener">ISM</a></nav>
 ${guide('17 27 29 30 31 32 33 34 36 37',1)}</section>
 <div class="dailygrid">${sections.map(([title,refs,fields,outputs],i)=>`<section class="card strip">${header(i+2,title)}
 ${i===5?`<div class="checks">${lists.map((s,j)=>`<label><input type="checkbox" data-key="check${j}"> ${s}</label>`).join('')}</div><label>Contract <select data-key="contract"><option>MNQ</option><option>NQ</option></select></label>`:''}
 ${i===6?'<p class="small">'+routine+'</p><p class="small muted">After the close, compare the first move with the 15-minute result. Each weekend group sessions by release, compare fill costs and CVD failures, then choose one rule to test next week.</p>':''}
 ${i===3?'<p class="xs muted">Inferred context only · Change dealer sign and test the opposite case. Daily scale uses NQ × (IV % / 100) / √252, with VXN as fallback.</p>':''}
 <div class="dayfields">${pairs(fields).map(([id,label])=>field(id,label)).join('')}</div>
 <div class="metrics">${pairs(outputs).map(([id,t])=>`<span>${t}<b id="metric-${id}">—</b></span>`).join('')}</div>
 ${i===5?'<p class="xs muted">Ceiling uses the smallest remaining budget ÷ planned contract loss, rounded down. R uses your original planned dollars. Slippage may exceed the estimate.</p>':''}
 ${guide(refs,i+2,fields,outputs)}</section>`).join('')}</div></div><div id="printDay"></div>`;
const $=s=>page.querySelector(s), all=s=>[...page.querySelectorAll(s)];
const status=$('#dailyStatus'),date=$('#dayDate');
let data,key,observations;
document.addEventListener('nq:observations',e=>{observations=e.detail;});
const get=k=>page.querySelector('[data-key="'+k+'"]');
const number=v=>v===undefined||v===null||String(v).trim()===''||!Number.isFinite(+v)?null:+v;
const fmt=x=>Number.isFinite(x)?String(+x.toFixed(4)):'—';
const eventRow=(r,i)=>`<tr data-row="${i}"><td><select aria-label="Event ${i+1}" data-col="event"><option value="">Choose release</option>${events.map((e,j)=>`<option value="${j}" ${r.event===String(j)?'selected':''}>${e}</option>`).join('')}</select></td>
 <td><input type="time" aria-label="Time ET" data-col="time"></td><td>${units[r.event]||'—'}</td>
 ${['consensus','actual','mean','sd','count'].map(k=>`<td><input type="number" step="any" aria-label="${k}" data-col="${k}"></td>`).join('')}
 <td class="diff"></td><td class="z"></td><td><button type="button" aria-label="Remove release" class="inline-link" data-remove="${i}">×</button></td></tr>`;
function rows(){
 $('tbody').innerHTML=data.events.map(eventRow).join('');
 all('[data-row]').forEach((tr,i)=>tr.querySelectorAll('input').forEach(el=>el.value=data.events[i][el.dataset.col]||''));
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data));status.textContent='Saved locally · '+date.value+' ET';}
 catch{status.textContent='Storage unavailable. Print before leaving the page.';}
}
function load(){
 if(!date.value){date.value=etDate();}
 key='nq_daily_v1:'+profile+':'+date.value;
 try{data=JSON.parse(localStorage.getItem(key));}catch{data=null;}
 if(!data?.fields||!data.times||!Array.isArray(data.events))data={fields:{},times:{},events:[{}]};
 all('[data-key]').forEach(el=>{let v=data.fields[el.dataset.key];if(el.type==='checkbox')el.checked=!!v;else el.value=v??(el.tagName==='SELECT'?'MNQ':'');});
 status.textContent='Worksheet · '+date.value+' ET';
 rows();compute();
}
function compute(){
 const n=k=>number(data.fields[k]), ok=(...keys)=>keys.every(k=>n(k)!==null);
 const metric=(id,x)=>$('#metric-'+id).textContent=typeof x==='string'?x:fmt(x);
 all('[data-time]').forEach(el=>el.textContent=data.times[el.dataset.time]||'');
 all('[data-row]').forEach((tr,i)=>{
  const r=data.events[i],a=number(r.actual),c=number(r.consensus),sd=number(r.sd),m=number(r.mean),count=number(r.count);
  const s=events[r.event]&&a!==null&&c!==null?(a-c)*(r.event==='12'?100:1):null;
  tr.querySelector('.diff').textContent=fmt(s)+(s!==null&&r.event==='12'?' bp':'');
  tr.querySelector('.z').textContent=fmt(s!==null&&m!==null&&sd>0&&Number.isInteger(count)&&count>=2?(s-m)/sd:null);
 });
 for(const [k,v] of [['s2','us2y'],['s3','u3'],['be','real10y']])metric(k,ok('us10y',v)?(n('us10y')-n(v))*(k==='be'?1:100):null);
 metric('curve',n('vx1')>0&&n('vx2')>0?(n('vx2')>n('vx1')?'Contango':n('vx2')<n('vx1')?'Backwardation':'Flat'):'—');
 const fair=ok('cash','rate','div','days')&&n('days')>=0&&n('cash')>0?n('cash')*Math.exp((n('rate')-n('div'))*n('days')/36500):null;
 metric('fair',fair);metric('basis',n('nq')>0&&n('cash')>0?n('nq')-n('cash'):null);metric('gap',fair!==null&&n('nq')>0?n('nq')-fair:null);
 const iv=n('iv')??n('vxn');
 metric('move',iv!==null&&iv>=0&&n('nq')>0?n('nq')*iv/100/Math.sqrt(252):null);
 metric('vrp',iv!==null&&iv>=0&&ok('rv')&&n('rv')>=0?iv-n('rv'):null);
 const contract=get('contract').value;
 const cost=ok('slip','fees','stop')?ResearchMath.size({risk:0,point:Study.points[contract],stop:n('stop'),fees:n('fees'),ticks:n('slip')}):null;
 const plan=cost&&ok('max','loss','floor','budget')&&n('loss')>=0&&n('max')>=0?ResearchMath.size({risk:n('budget'),daily:Math.max(0,n('max')-n('loss')),floor:n('floor'),stop:n('stop'),fees:n('fees'),ticks:n('slip'),point:Study.points[contract]}):null;
 metric('per',cost?.unit??null);metric('size',plan?.quantity??null);metric('r',n('budget')>0&&ok('pnl')?n('pnl')/n('budget'):null);
}
date.onchange=load;
page.addEventListener('input',e=>{
 const el=e.target,{key:k,col}=el.dataset;
 if(k){data.fields[k]=el.type==='checkbox'?el.checked:el.value;delete data.times[k];}
 else if(col){
  const i=+el.closest('tr').dataset.row;
  if(col==='event'){
    const current=data.events[i];
    if(!['mean','consensus','actual','count','sd'].some(k=>current[k])||confirm('Changing the release clears its previous figures. Continue?'))data.events[i]={event:el.value,time:current.time};
    rows();
  }
  else data.events[i][col]=el.value;
 }else return;
 compute();save();
});
$('#addEvent').onclick=()=>{
 if(data.events.length>=events.length){status.textContent='All 13 release rows are available.';return;}
 data.events.push({});rows();compute();save();$('tbody tr:last-child select').focus();
};
$('tbody').onclick=e=>{
 if(!e.target.hasAttribute('data-remove'))return;
 const i=Number(e.target.dataset.remove);
 if(Object.values(data.events[i]).some(Boolean)&&!confirm('Remove this release and its entries?'))return;
 data.events.splice(i,1);if(!data.events.length)data.events.push({});rows();compute();save();
};
$('#loadMarket').onclick=()=>{
 if(date.value!==etDate()){status.textContent='Market Monitor imports are available only for the current New York date.';return;}
 let snap;try{snap=JSON.parse(localStorage.getItem('nq_macro_snapshot_v1'));}catch{}
 snap=observations||snap;
 let count=0;
 for(const k of ['us2y','us10y','real10y','sofr','nq','vix','vxn','dxy']){
  const s=snap?.series?.[k],last=s?.points?.at(-1);
  if(!last||!Number.isFinite(last[1])||get(k).value)continue;
  data.fields[k]=get(k).value=String(last[1]);data.times[k]='Market Monitor · '+(s.as_of||last[0])+(s.status==='carried'?' · retained':'');count++;
 }
 compute();save();status.textContent+=count?' · Imported '+count+' dated observations. Check timestamps.':' · No blank matches. Refresh Market Monitor or enter values manually.';
};
function printSheet(){
 const boxes=sections.map(([title,refs,fields,outputs],i)=>{
  const items=pairs(fields).map(([id,t])=>[t,get(id).value||'________',data.times[id]||'']);
  pairs(outputs).forEach(([id,t])=>items.push([t,$('#metric-'+id).textContent,'']));
  const before=i===6?'<p>'+routine+'</p>':i===5?'<p>'+get('contract').value+' · '+lists.map((l,j)=>(get('check'+j).checked?'☑ ':'☐ ')+l).join(' ')+'</p>':'';
  return `<section><h3>${esc(title)}</h3>${before}<div>${items.map(([t,v,stamp])=>`<span><b>${esc(t)}</b> ${esc(v)} ${esc(stamp)}</span>`).join('')}</div></section>`;
 });
 const list=all('[data-row]').map((tr,i)=>{
  const e=data.events[i];return [events[e.event]||'Event',e.time||'__:__',units[e.event]||'',e.consensus,e.actual,e.mean,e.sd,e.count,tr.querySelector('.diff').textContent,tr.querySelector('.z').textContent].map(v=>esc(v||'—')).join(' · ');
 });
 const out=$('#printDay');
 out.innerHTML='<h2>Skew — Daily Macro + NQ Dashboard · '+esc(date.value)+' ET</h2><h3>Event · ET · unit · consensus · actual · prior mean · SD · n · surprise · Z</h3><div class="printEvents">'+list.map(l=>'<span>'+l+'</span>').join('')+'</div><div class="printBoxes">'+boxes.join('')+'</div><p>Manual and dated inputs · Check timestamps. Dealer levels are estimates. Risk arithmetic is illustrative. Gaps can exceed planned losses.</p>';
}
window.addEventListener('beforeprint',()=>{if(page.classList.contains('active'))printSheet();});
$('#dayPrint').onclick=()=>{printSheet();window.print();};
load();
})();
