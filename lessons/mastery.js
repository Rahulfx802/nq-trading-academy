// Register each workshop once before the course builds its indexes.
window.Mastery=(()=>{
 const modules={m24:VolumeMastery,m25:TpoMastery},terms=[],index=[];
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const {FLASHCARDS,FORMULAS,QUIZ_BANK}=P3_DATA;
 const extra={
  m24:[['D-shaped profile','Volume is concentrated near the middle. Compare both edges with the prior range before calling it balance.'],
   ['P-shaped profile','More volume sits near the top, with a thinner lower stem. This does not identify the buyers or prove short covering.'],
   ['b-shaped profile','A lower bulge and a thinner upper stem. Check the sequence of trades before inferring how price got there.'],
   ['Triple distribution','Three concentrations of activity with thinner areas between. Mark each local peak and watch how price crosses the valleys.'],
   ['Thin staircase profile','Activity is spread along the range. Check the time sequence to see whether price advanced, fell or retraced.']],
  m25:[['Open drive','Price leaves the open with limited early overlap. A return through the open weakens the description.'],
   ['Open test drive','Price first probes a reference, then moves away. Record the test and whether later brackets sustain the move.']]
 };
 for(const [id,m] of Object.entries(modules)){
   const t=TUTORS[id],l=LAB.byId[id];
   const [refName,ref]=m.refs[0];
   t.refs=[...m.refs,...t.refs];
   const all=[...m.terms,...extra[id]];
   for(const [q,a] of all){
     terms.push({id,q,a,links:m.refs.map(r=>r[1])});
     if(!t.terms.some(([key])=>key.toLowerCase()===q.toLowerCase()))t.terms.push([q,a]);
   }
   m.cards.forEach(([q,a],i)=>FLASHCARDS.push({id:'mastery-'+id+'-'+i,lesson:id,cat:'Market Profile',diff:'medium',q,a}));
   m.quiz.forEach(([q,a,b,c,e],i)=>{
     const o=[a,b,c];
     l.quiz.push({t:q,o,a:0,e});
     QUIZ_BANK.push({id:'mastery-'+id+'-'+i,topic:m.title,lesson:id,q,o,a:0,w:[e,e,e],reason:e});
   });
   for(const [name,eq,def,eg] of m.formulas)FORMULAS.push({name,eq,vars:[def],eg,refName,ref,lesson:id,cat:'Order Flow'});
   const tmp=document.createElement('div');tmp.innerHTML=m.html();
   index.push({id,title:m.title,kind:'Interactive chapter',text:[m.title,tmp.textContent,...all.flat(),...m.cards.flat(),...m.quiz.flat(),...m.formulas.flat()].join(' '),w:4});
 }
 const jump=id=>modules[id]?'<button type="button" class="btn" data-jump=".mastery-unit">'+modules[id].title+'</button>':'';
 const buttons=()=>Object.entries(modules).map(([id,m])=>'<button type="button" class="btn" data-school="'+id+'">'+m.title+'</button>').join('');
 function chapter(id){
   const m=modules[id];if(!m)return '';
   const next=id==='m24'?'m25':'m24';
   return '<div class="mastery-unit">'+m.html()+'<div class="teach-actions"><button type="button" class="btn" data-deck="'+id+'">Review flashcards</button><button type="button" class="btn" data-jump=".quiz">Test yourself</button><button type="button" class="btn" data-school="'+next+'">'+modules[next].title+' →</button></div><details class="card"><summary>Reading and platform references</summary>'+courseSources({refs:m.refs})+'</details></div>';
 }
 function lab(id){
   if(!modules[id])return '';
   return '<details class="mastery-lab"><summary>Explore '+modules[id].title+'</summary>'+(id==='m24'?VolumeMastery.lab():TpoMastery.html())+'</details>';
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-school]');if(!b)return;
   const id=b.dataset.school;
   NQ.goTo(id);
   requestAnimationFrame(()=>document.querySelector('#page-'+id+' [data-jump=".mastery-unit"]')?.click());
 });
 function calculate(root){
   const read=k=>root.querySelector('[name="'+k+'"]').value;
   const output=root.querySelector('output');
   const [base,width,target]=['base','width','target'].map(k=>Number(read(k)));
   const data=read('counts').trim().split(/[,\s]+/).map(Number);
   if(!read('base')||!read('counts').trim()||/(^\s*,|,\s*,|,\s*$)/.test(read('counts'))||!Number.isFinite(base)||Math.abs(base)>1e7||!(width>=.01&&width<=100000)||target<1||target>100||data.length<2||data.length>50||data.some(v=>!Number.isSafeInteger(v)||v<0||v>1e10)||!data.some(Boolean)){
     output.textContent='Use 2–50 whole counts, at least one positive, a starting price, a positive row spacing and a target between 1 and 100%.';return;
   }
   const unit=read('type'),sum=data.reduce((a,b)=>a+b,0),middle=(data.length-1)/2;
   const poc=data.reduce((a,v,i)=>v>data[a]||v===data[a]&&Math.abs(i-middle)<Math.abs(a-middle)?i:a,0);
   const price=i=>+(base+i*width).toFixed(6);
   let lo=poc,hi=poc,n=data[poc],log=['Start at '+price(poc)+' with '+n+' '+unit+'.'];
   while(n*100<sum*target&&(lo||hi<data.length-1)){
     const below=data[lo-1]??-1,above=data[hi+1]??-1,steps=[];
     if(below>=above){n+=below;steps.push(price(--lo)+' (+'+below+')')}
     if(above>=below){n+=above;steps.push(price(++hi)+' (+'+above+')')}
     log.push('Add '+steps.join(' and ')+'. Running count '+n+'.');
   }
   output.innerHTML='<strong>'+(unit==='contracts'?'VPOC':'TPOC')+' '+price(poc)+' · VAL '+price(lo)+' · VAH '+price(hi)+'</strong><p>'+n+' of '+sum+' '+unit+' inside value ('+(100*n/sum).toFixed(1)+'%). Target count '+ +(sum*target/100).toFixed(4)+'.</p><ol>'+log.map(line=>'<li>'+esc(line)+'</li>').join('')+'</ol>';
 }
 function install(){
   document.querySelector('#teach-gallery').insertAdjacentHTML('beforebegin','<div class="teach-actions">'+buttons()+'</div>');
   const calc=document.createElement('article');calc.className='card mastery-calc';
   calc.innerHTML=`<h3>Build a value area · Volume or TPO</h3><p>Enter counts from the lowest price up. Use one count per price, including zero for any intervening empty row. The results show row labels. For grouped rows, use your chart’s edge convention.</p>
    <div class="calc-in"><label class="field">Measure<select name="type"><option value="contracts">Volume in contracts</option><option value="letters">TPO letters</option></select></label>
    <label class="field">Lowest price<input name="base" type="number" step="any" value="21500"></label>
    <label class="field">Row spacing<input name="width" type="number" min=".01" step="any" value="0.25"></label>
    <label class="field">Target %<input name="target" type="number" min="1" max="100" value="70"></label></div>
    <label class="field">Counts · low to high<input name="counts" maxlength="600" value="100, 180, 360, 220, 140"></label>
    <output aria-live="polite" class="calc-out"></output><p>Start with the highest count. Break ties by proximity to the middle, then by lower price. Compare one row on each side. Include the larger, or both on a tie. Stop once the target is reached or exceeded.</p>
    <div class="teach-actions">${buttons()}</div>`;
   document.querySelector('#calcList').before(calc);
   calc.oninput=()=>calculate(calc);calculate(calc);
   for(const key of ['daily','concepts','glossary','resources','flashcards','formulas','mylearning','quizzes','replay','markets','monitor','studio','research','lessons','home']){
     const page=document.getElementById('page-'+key);if(!page)continue;
     const context={
        daily:'Before the open, record prior value and extremes. After the first hour add initial balance.',
        monitor:'For an event study, separate the price range before the release from value that forms afterward.',
        markets:'To study a market reaction, mark the prior range and value area on the same contract.',
        replay:'A daily close cannot reconstruct an intraday profile. Use these simulated sessions for practice.',
        research:'Practice interpreting executed volume and time at price before testing a new session.'
     }[key]||'Compare contracts traded at each price with the time brackets that visited it.';
     const insert=()=>{
       if(page.querySelector('.mastery-links'))return;
       page.insertAdjacentHTML('beforeend','<aside class="card mastery-links"><h3>Profile workshops</h3><p>'+context+'</p><div class="teach-actions">'+buttons()+'</div></aside>');
     };
     insert();
     new MutationObserver(insert).observe(page,{childList:true});
   }
 }
 window.addEventListener('DOMContentLoaded',install);
 return {modules,terms,index,lab,jump,chapter};
})();
