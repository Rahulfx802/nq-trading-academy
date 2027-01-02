// Link one set of lesson records to the reader, revision tools and study indexes.
(() => {
'use strict';
const {MODS}=NQ, {FLASHCARDS, QUIZ_BANK, FORMULAS}=P3_DATA;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const text=s=>`<p>${esc(s)}</p>`;
const uniqueRefs=items=>[...new Map(items.map(pair=>[pair[1]||pair[0],pair])).values()];
const category=['Futures Mechanics','Macroeconomics','Bonds','Options','Order Flow','Options','Trading Statistics'];
for(const m of MODS){
  const lesson=m.id,l=LAB.byId[lesson],t=TUTORS[lesson];
  if(!t) throw Error('Missing lesson '+lesson);
  l.tutor=t;
  const replay=REPLAYS[lesson];
  if(replay?.[7])t.refs=uniqueRefs([...t.refs,replay[7]]);
  l.refs=uniqueRefs([...t.refs,...l.refs]);
  m.desc=t.plain;
  const cat=['m24','m25','a-nodes','a-amt','a-developing'].includes(lesson)?'Market Profile':
    ['m20','m22','o-dealer','o-bs'].includes(lesson)?'Greeks':lesson.startsWith('s-')?'Market Structure':category[l.phase];
  const add=(key,diff,q,a)=>FLASHCARDS.push({id:'teach-'+lesson+'-'+key,lesson,cat,diff,q,a});
  add('plain','easy','Explain in your own words · '+m.title,t.plain);
  t.terms.forEach(([term,definition],i)=>add('word'+i,'easy',term,definition));
  add('trap','medium','What is wrong with this claim? “'+t.trap[0]+'”',t.trap[1]);
  const [q,correct,b,c,e]=t.check;
  add('apply','hard',q,correct+' '+e);
  if(replay)add('replay','medium','Recall the replay · '+replay[6][0],replay[6][1]);
  const item={o:[correct,b,c],a:0};
  l.quiz.push({t:q,...item,e});
  QUIZ_BANK.push({id:'scenario-'+lesson,topic:m.short,lesson,q,...item,w:[e,'Compare your answer with the evidence below.','Check the assumptions against the explanation.'],reason:e});
}
for(const phase of CURRICULUM) phase.reading=uniqueRefs(phase.ids.flatMap(id=>LAB.byId[id].refs));
const formulas=[
  ['a-absorb','Price progress per 100 net contracts','100 × |change in midprice in ticks| ÷ |delta|','Compare equal windows and similar market conditions. Skip small or zero net volume. Inspect the path and replenishment separately.','A 2-tick change with +400 delta gives 0.5 tick per 100. With +100 delta it gives 2.'],
  ['a-dom','Displayed book imbalance','(bid size − ask size) ÷ (bid size + ask size)','Use the same number of price levels on each side at one instant. An empty book has no ratio.','90 bid and 60 offered gives 30 ÷ 150 = 0.20, or +20%.'],
  ['a-footprint','Footprint row delta','ask-initiated quantity − bid-initiated quantity','Here ask volume means buyers lifted the ask and bid volume means sellers hit the bid. Count contracts.','25 × 90 means 115 total contracts and +65 delta.'],
  ['a-amt','Share of volume above a boundary','100 × volume strictly above ÷ total volume','Include trades exactly on the line in total only. A positive total is required. Choose a time window in advance.','540 of 900 contracts above the edge gives 60%. Check the closes too.'],
  ['a-overnight','Opening position within overnight range','100 × (open − low) ÷ (high − low)','Use the same contract. A zero range has no defined result. Values can fall outside 0 to 100.','Opening at 20,008 within 20,000 to 20,080 gives 10%.'],
  ['p-testing','Net result after execution costs','gross profit − fees − costs not reflected in simulated fills','Use the same currency. Avoid charging the spread or slippage twice if already included in fills.','$60 gross less $6 fees and $12 extra slippage gives $42 net.']
];
for(const [lesson,name,eq,def,eg] of formulas){
  const l=LAB.byId[lesson], [refName,ref]=l.refs[0];
  FORMULAS.push({lesson,name,eq,vars:[def],eg,refName,ref,cat:l.phase===6?'Risk':'Order Flow'});
}
const flow=t=>`<ol class="teach-flow">${t.flow.map(([heading,caption],i)=>`<li><span>0${i+1}</span><b>${esc(heading)}</b><small>${esc(caption)}</small></li>`).join('')}</ol>`;
function chart(t){
  const [title,unit,rows,caption]=t.chart;
  const values=rows.map(r=>r[1]),lo=Math.min(0,...values),hi=Math.max(0,...values),span=hi-lo||1;
  const x=n=>100*(n-lo)/span;
  return `<figure class="teach-chart"><figcaption><h4>${esc(title)}</h4><small>${esc(unit)} · Illustrative data</small></figcaption>
    <div class="teach-bars">${rows.map(([label,n])=>`<div class="teach-bar"><span>${esc(label)}</span>
      <div aria-hidden="true"><i style="left:${x(0)}%"></i><b class="${n<0?'neg':''}" style="left:${x(Math.min(n,0))}%;width:${100*Math.abs(n)/span}%"></b></div>
      <strong>${esc(n.toLocaleString('en-US',{maximumFractionDigits:10}))}</strong></div>`).join('')}</div>
    <div class="teach-note"><b>How to read it</b> ${esc(caption)}</div></figure>`;
}
const tapes=[
 ['Sellers absorb',[[80,20000],[120,20000],[300,20000],[0,19999]],'500 contracts bought at the same offer. New supply filled the buyers. The last price then slipped four ticks. The stall came first, the rejection came later.'],
 ['Buyers break through',[[80,20000],[120,20000],[300,20000],[60,20001]],'Exactly the same first three waves. This time the offer cleared and the next wave paid four ticks more. The stall alone could never guarantee a reversal.'],
 ['Buying fades',[[80,20000],[20,20000],[5,20000],[0,19999]],'From 80 to just 5 in equal windows. Buyers slowed down, so far less supply was needed to hold the price. This is more consistent with exhaustion.']
];
function tape(k=0,n=3){
  const [name,rows,answer]=tapes[k],seen=rows.slice(0,n),price=seen.at(-1)[1];
  return `<div class="teach-tape" data-mode="${k}" data-count="${n}">
  <h4>Replay the same high three ways</h4>
  <p>Each column covers ten seconds. Watch how much buyers take at the ask, then look at the last traded price. The dashed line marks 20,000.</p>
  <div class="teach-actions">${tapes.map(([label],i)=>`<button type="button" class="btn" data-tape="${i}" aria-pressed="${i===k}">${label}</button>`).join('')}</div>
  <svg viewBox="0 0 340 183" role="img" aria-label="${esc(name)}. ${seen.map(([v,p])=>v+' bought, last price '+p).join('. ')}">
    ${[20001,20000,19999].map((v,i)=>`<text x="0" y="${22+i*31}">${v.toLocaleString('en-US')}</text><path d="M53 ${18+i*31} H335" stroke="currentColor" opacity="${i===1?.6:.2}" stroke-dasharray="4 4"/>`).join('')}
    <polyline stroke="var(--ink)" stroke-width="2.5" fill="none" points="${seen.map(([,p],i)=>[86+i*70,49-(p-20000)*31].join(',')).join(' ')}"/>
    <text x="0" y="126">Buys</text><text x="0" y="171">Time</text>
    ${seen.map(([v,p],i)=>`<circle cx="${86+i*70}" cy="${49-(p-20000)*31}" r="4" fill="var(--ink)"/>
    <rect x="${68+i*70}" y="${151-v*.15}" width="36" height="${v*.15}" rx="3" fill="var(--sea)"/><text x="${86+i*70}" y="${146-v*.15}" text-anchor="middle">${v}</text><text x="${86+i*70}" y="171" text-anchor="middle">${(i+1)*10}s</text>`).join('')}
  </svg>
  <div class="teach-actions"><button type="button" class="btn" data-tape="reset">Restart</button><button type="button" class="btn solid" data-tape="next" ${n===4?'disabled':''}>${n<3?'Next 10 seconds':n===3?'Reveal the ending':'End of replay'}</button></div>
  <p aria-live="polite"><strong>${seen.reduce((sum,row)=>sum+row[0],0)} bought · Last price ${price.toLocaleString('en-US')}</strong> ${n===4?answer:n===3?'The high is still holding. What evidence would change your mind?':'Compare the height of the bars with the line above.'}</p>
  <small>Simulated NQ tape. Only buyer-initiated volume is plotted. A zero bar can include trades initiated by sellers.</small></div>`;
}
function pictures(id){
  const t=TUTORS[id];
  return '<section class="teach-recall" data-topic-id="'+id+'">'+flow(t)+'<button type="button" class="btn" data-recall="start">Test your memory of this diagram</button></section>'+(id==='a-absorb'?tape():'')+chart(t);
}
const worked=(c,i)=>`<article class="teach-case"><small>EXAMPLE 0${i+1}</small><h4>${esc(c[0])}</h4>${text(c[1])}
   <details ${i===0?'open':''}><summary>Walk through the answer</summary>${text(c[2])}<div class="teach-note">${esc(c[3])}</div></details></article>`;
const drill=id=>`<button type="button" class="btn" data-deck="${id}">Study these flashcards</button>`;
const pick=(id,all=false)=>`<select class="teach-select" aria-label="Select a lesson">${all?'<option value="">All lessons</option>':''}${MODS.map(m=>`<option value="${m.id}" ${m.id===id?'selected':''}>${m.step} · ${esc(m.title)}</option>`).join('')}</select>`;
function recap(id){
 const t=TUTORS[id];
 return `<details class="teach-mini"><summary>In plain English · ${esc(NQ.MODS.find(m=>m.id===id).short)}</summary>${text(t.plain)}${text(t.story)}<b>${esc(t.memory)}</b><div class="teach-actions">${drill(id)}${Study.related(id)}</div></details>`;
}
// Render only visited lessons. Indexing uses the same underlying data so all lessons remain searchable.
function mount(id){
  const el=document.getElementById('page-'+id);
  if(!el||!Object.hasOwn(TUTORS,id)||el.querySelector('.teach-reader')) return;
  const l=LAB.byId[id],t=l.tutor;
  const jump=(where,label)=>`<button type="button" class="btn" data-jump="${where}">${label}</button>`;
  el.querySelector('.modules').insertAdjacentHTML('beforebegin',`<div class="teach-reader">
    <article class="card teach-intro">
      <div class="teach-tag">Start here</div>${text(t.plain)}
      <div class="teach-actions">${Mastery.jump(id)}${jump('.rp','▶ Replay')}${jump('.teach-steps','Step by step')}${jump('.teach-pictures','Pictures')}${jump('.teach-examples','Examples')}${jump('.modules','Go deeper')}${jump('.quiz','Quiz')}</div>
      <div class="teach-story"><h4>Picture this</h4>${text(t.story)}</div>
      <dl class="teach-terms">${t.terms.slice(0,Mastery.modules[id]?3:Infinity).map(([term,d])=>`<div><dt>${esc(term)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
    </article>
    <article class="card teach-live">${Replay.draw(id)}</article>
    ${Mastery.chapter(id)}
    <article class="card teach-steps"><div class="teach-tag">How it works</div>
    ${t.steps.map(([heading,p],i)=>`<div class="teach-step"><span>${i+1}</span><div><h4>${esc(heading)}</h4>${text(p)}</div></div>`).join('')}</article>
    <article class="card teach-pictures"><div class="teach-tag">See it happen</div>${pictures(id)}</article>
    <article class="card teach-examples"><div class="teach-tag">Work it out · Practice figures</div>${t.cases.map(worked).join('')}</article>
    <article class="card teach-review"><div class="teach-tag">Catch the mistake</div>
    <h4>“${esc(t.trap[0])}”</h4>
    <details><summary>What does this miss?</summary>${text(t.trap[1])}</details>
    <div class="teach-memory"><small>REMEMBER</small>${text(t.memory)}</div>
    <div class="teach-actions">${drill(id)}${jump('.chapter-reader','Explain it yourself')}${jump('.quiz','Take the quiz')}</div>
    ${courseSources({refs:t.refs})}</article>
    <div class="teach-tag">Go deeper · Models, definitions and more examples</div></div>`);
}
function gallery(id){
  const g=document.getElementById('teach-gallery');
  g.innerHTML=`<div class="teach-tag">Lesson replays &amp; diagrams</div>${pick(id)}<div class="teach-reader">${Replay.draw(id)}${Mastery.lab(id)}${pictures(id)}</div><div class="teach-actions">${Study.related(id)}${drill(id)}</div>`;
  g.querySelector('select').onchange=e=>gallery(e.target.value);
}
function install(){
  document.querySelector('#p3LabBody').insertAdjacentHTML('beforebegin','<article id="teach-gallery" class="card"></article>');
  gallery('a-absorb');
  document.querySelector('#calcList').insertAdjacentHTML('beforebegin',`<article class="card teach-calc"><h3>Order flow · Effort and movement</h3>
   <p>Use two equal time windows from one contract. For each, record quantities at the offer and bid plus the signed movement of the quote midpoint in ticks. Try changing just the second move.</p>
   ${[0,1].map(i=>`<fieldset><legend>${i?'Second':'First'} window</legend>${['Bought at ask','Sold at bid','Move in ticks'].map((title,j)=>`<label class="field">${title}<input type="number" ${j===2?'step="0.5"':'min="0" step="1"'} value="${[500,40,i?1:6][j]}" required></label>`).join('')}</fieldset>`).join('')}
   <output aria-live="polite"></output>${recap('a-absorb')}</article>`);
  const calc=document.querySelector('.teach-calc');
  calc.oninput=()=>{
    const result=Array.from(calc.querySelectorAll('fieldset'),(f,i)=>{
      const inputs=[...f.querySelectorAll('input')];
      if(inputs.some(v=>!v.validity.valid||!Number.isFinite(v.valueAsNumber))) return 'Enter whole, nonnegative quantities and a movement in half-tick increments.';
      const [a,b,x]=inputs.map(v=>v.valueAsNumber),d=a-b;
      const rate=d&&Math.abs(d)>=.05*(a+b)?(100*Math.abs(x)/Math.abs(d)).toFixed(2)+' ticks per 100 net contracts':'ratio skipped because the imbalance is zero or below 5% of volume';
      return (i?'Second':'First')+' window · Delta '+d+' · Move '+x+' ticks · '+rate;
    });
    calc.querySelector('output').innerHTML=result.map(text).join('')+text('Less movement for similar heavy buying can suggest opposing supply. Inspect the actual path and refill activity. The 5% filter is an illustrative safeguard. Small samples are unreliable.');
  };
  calc.oninput();
  const active=document.querySelector('.page.active')?.id.slice(5);
  mount(active);
}
document.addEventListener('nq:page',e=>mount(e.detail));
document.addEventListener('DOMContentLoaded',install);
document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  if(btn.hasAttribute('data-recall')){
    const area=btn.closest('.teach-recall'), t=TUTORS[area.dataset.topicId];
    const i=Number(area.dataset.round||0), action=btn.dataset.recall;
    if(action==='stop'||i===t.flow.length){
      area.dataset.round=0;
      area.innerHTML=flow(t)+'<button type="button" class="btn" data-recall="start">Test your memory of this diagram</button>';
    }else if(action==='start'||action==='next'){
      const choices=Learning.shuffle([...new Set(t.flow.map(pair=>pair[1]))]);
      area.innerHTML='<h4>'+esc(t.flow[i][0])+'</h4><p>Step '+(i+1)+' of '+t.flow.length+' · Which caption belongs here?</p>'+
        '<div class="teach-actions">'+choices.map(v=>'<button type="button" class="btn" data-recall="guess">'+esc(v)+'</button>').join('')+
        '</div><button type="button" class="inline-link" data-recall="stop">Back to diagram</button>';
    }else{
      const correct=btn.textContent===t.flow[i][1];
      area.dataset.round=i+1;
      const last=i===t.flow.length-1;
      area.innerHTML='<p role="status">'+(correct?'Correct. ':'Review this pair. ')+esc(t.flow[i].join(' → '))+'</p>'+
        (last?text(t.memory):'')+'<button type="button" class="btn" data-recall="next">'+(last?'See the diagram':'Next step')+'</button>';
    }
    area.querySelector('button').focus({preventScroll:true});
    return;
  }
  if(btn.dataset.jump){
    const target=btn.closest('.page').querySelector(btn.dataset.jump);
    if(!target)return;
    for(let ancestor=target.parentElement;ancestor;ancestor=ancestor.parentElement)if(ancestor.tagName==='DETAILS')ancestor.open=true;
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  if(btn.dataset.deck){
    NQ.goTo('flashcards');
    document.dispatchEvent(new CustomEvent('teach:deck',{detail:btn.dataset.deck}));
  }
  if(btn.dataset.tape){
    const box=btn.closest('.teach-tape'),mode=btn.dataset.tape;
    const k=Number.isInteger(Number(mode))?Number(mode):+box.dataset.mode;
    const n=mode==='reset'?1:mode==='next'?Math.min(4,Number(box.dataset.count)+1):3;
    const holder=box.parentElement;
    box.outerHTML=tape(k,n);
    holder.querySelector(`[data-tape="${n===4?'reset':mode}"]`)?.focus({preventScroll:true});
  }
});
window.Teach={recap,drill,pick,esc,worked};
})();
