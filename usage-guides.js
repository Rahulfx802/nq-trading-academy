// The same collapsed reference is used by lessons, concept headings and tool cards.
(() => {
  'use strict';
  const {topics, formulas} = window.SkewGuides;
  const labels = ['When to use it', 'What to look at', 'What each state means', 'How to read it and what to do'];
  const pages = {
    lessons:'study', concepts:'study', calculators:'tools', quizzes:'review', mylearning:'backup',
    flashcards:'cards', visuallab:'lab', formulas:'formulas'
  };
  const macro = {
    'Index futures':'index', 'Rates & funding':'rates', 'Currencies & volatility':'fx',
    'Global central banks & yen carry':'m9', 'Yen carry unwind monitor':'m10',
    'Fed (FOMC)':'m13', 'BOJ (Japan)':'m10', 'ECB (Europe)':'ecb',
    'China large caps':'e-global', 'Upcoming policy decisions':'calendar'
  };
  const instruments = {'2s10s':'m7', EFFR:'effr', TIPS:'tips', SOFR:'sofr', VXN:'m17', MOVE:'move'};
  const labs = {
    1:'m3', 2:'m7', 4:'greeks', 5:'o-surface', 6:'m21', 7:'rr', 8:'m24',
    9:'tpo', 10:'m26', 11:'a-footprint', 12:'a-dom', 13:'s-tick', 14:'p-montecarlo'
  };
  const quick = {size:'m28', move:'m18', exp:'p-expectancy', bond:'m3', real:'tips', liq:'e-balance'};
  const scenarios = {
    pos:'budget', risk:'risk', sl:'stop', rmult:'rmult', exp:'p-expectancy', pf:'p-pf',
    ror:'p-ruin', ddrec:'recovery', vix:'vix', yspr:'m7', real:'fisher', dur:'m3',
    bondpy:'ytm', greeks:'greeks', iv:'m19', gex:'gex', dex:'dex', basis:'m23',
    tick:'f-family', comp:'compound', mc:'p-montecarlo', auction:'m8', range:'range',
    kelly:'kelly', optimal:'optimal', tail:'tail', impact:'impact'
  };
  const sections = {'Weak-Topic Identification':'review','Export & Import Learning Data (JSON Backup)':'backup'};

  // One reusable guide panel, outside every card. The selected macro group's
  // panel sits below the whole grid; other guides use a non-layout popover.
  // Stable keys allow refreshes/timeframe changes to rebuild the chart cards
  // without opening another guide or losing the selected guide.
  const entries = new Map();
  let active = null, queued = false, repositionFrame = 0;
  const panel = document.createElement('section');
  panel.id='usage-guide-panel';panel.className='usage-panel';panel.hidden=true;
  panel.setAttribute('aria-labelledby','usage-guide-title');panel.setAttribute('role','region');
  const head=document.createElement('div');head.className='usage-panel-head';
  const title=document.createElement('h4');title.id='usage-guide-title';
  const close=document.createElement('button');close.type='button';close.className='usage-panel-close';close.textContent='Close';
  head.append(title,close);
  const list=document.createElement('dl');panel.append(head,list);
  const takeaway=document.createElement('p');
  takeaway.className='usage-takeaway';
  const caution=document.createElement('strong');
  caution.textContent='Watch out: ';
  const warning=document.createElement('span');
  takeaway.append(caution,warning);
  panel.append(takeaway);
  panel.tabIndex=-1;
  document.body.append(panel);
  const heading=el=>el.querySelector('h2,h3,h4')?.textContent.trim()||'';

  function place(entry, reveal=false) {
    const section=entry.target.closest('.macro-section,.macro-global');
    // On small screens use a floating panel near the trigger, not a long jump
    // to the bottom of a single-column stack of instruments.
    const inline=!!section && window.innerWidth>760;
    panel.classList.toggle('usage-panel-float',!inline);
    if(inline){
      if(panel.parentElement!==section)section.append(panel);
      panel.style.removeProperty('left');panel.style.removeProperty('top');
      if(reveal){
        const r=panel.getBoundingClientRect();
        if(r.bottom>window.innerHeight-12 || r.top<8)panel.scrollIntoView({block:'nearest',behavior:'smooth'});
      }
    }else{
      if(panel.parentElement!==document.body)document.body.append(panel);
      const r=entry.button.getBoundingClientRect();
      const w=panel.offsetWidth,h=panel.offsetHeight;
      const x=Math.max(12,Math.min(r.right-w,window.innerWidth-w-12));
      const below=r.bottom+8, above=r.top-h-8;
      const y=below>=12 && below+h<=window.innerHeight-12 ? below :
        above>=12 && above+h<=window.innerHeight-12 ? above : Math.max(12,(window.innerHeight-h)/2);
      panel.style.left=x+'px';panel.style.top=y+'px';
    }
  }
  function dismiss(returnFocus=false){
    if(active){
      const b=entries.get(active)?.button;
      if(b){b.setAttribute('aria-expanded','false');if(returnFocus&&b.isConnected)b.focus({preventScroll:true});}
    }
    active=null;panel.hidden=true;
    if(panel.parentElement!==document.body)document.body.append(panel);
  }
  function show(entry,reveal=true){
    if(active&&active!==entry.key)entries.get(active)?.button.setAttribute('aria-expanded','false');
    active=entry.key;entry.button.setAttribute('aria-expanded','true');
    title.textContent=entry.title;
    warning.textContent=entry.warning;
    list.replaceChildren();
    const t=LAB.byId[entry.button.dataset.topic]?.tutor;
    if(t){
      for(const [heading,body] of [['In plain English',t.plain],['Remember',t.memory]]){
        const dt=document.createElement('dt'),dd=document.createElement('dd');
        dt.textContent=heading; dd.textContent=body; list.append(dt,dd);
      }
    }
    labels.forEach((label,i)=>{
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=label;
      dd.textContent=entry.data[i];
      list.append(dt,dd);
    });
    panel.hidden=false;
    if(reveal)panel.scrollTop=0;
    place(entry,reveal);
    if(reveal)panel.focus({preventScroll:true});
  }
  close.addEventListener('click',()=>dismiss(true));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.preventDefault();dismiss(true);}});
  document.addEventListener('click',e=>{
    if(!active||panel.hidden||panel.contains(e.target)||e.target.closest('.usage-trigger'))return;
    if(panel.classList.contains('usage-panel-float'))dismiss();
  });
  document.addEventListener('nq:page',()=>dismiss());
  function reposition(){
    if(!active||panel.hidden||repositionFrame)return;
    repositionFrame=requestAnimationFrame(()=>{repositionFrame=0;const entry=entries.get(active);if(entry?.button.isConnected)place(entry);});
  }
  window.addEventListener('resize',reposition);
  window.addEventListener('scroll',reposition,true);
  document.addEventListener('focusin',e=>{
    if(active && !panel.contains(e.target) && !e.target.closest('.usage-trigger') &&
       panel.classList.contains('usage-panel-float'))dismiss();
  });

  function make(target,topic,key,titleOverride){
    const data=topics[topic];
    if(!target || !data || entries.get(key)?.target===target)return;
    const label=titleOverride || heading(target);
    const button=document.createElement('button');
    button.type='button';
    button.className='usage-trigger';
    button.dataset.topic=topic;
    button.title='How to use this';
    button.setAttribute('aria-label','How to use this — '+label);
    button.setAttribute('aria-controls',panel.id);
    button.setAttribute('aria-expanded','false');
    target.classList.add('usage-anchor');
    target.append(button);
    const entry={key,target,button,data,title:label,warning:data[4] || LAB.byId[topic].fails};
    entries.set(key,entry);
    button.addEventListener('click',()=>{
      if(active===key&&!panel.hidden)dismiss();
      else show(entry);
    });
  }

  for(const [id,topic] of Object.entries(pages)){
    make(document.querySelector('#page-'+id+' > .page-header'),topic,'page:'+id);
  }
  for(const {id,title} of NQ.MODS){
    make(document.querySelector('#page-'+id+' > .page-header'),id,'lesson:'+id,title);
  }
  document.querySelectorAll('h3[data-guide]').forEach(h=>{
    const name=h.textContent.trim();
    make(h,h.dataset.guide,'heading:'+name,name);
  });
  document.querySelectorAll('#conceptList .concept').forEach(el=>{
    const link=el.querySelector('strong [data-open]');
    make(el,link.dataset.open,'concept:'+link.dataset.open,link.textContent);
  });
  for(const [prefix,tools] of [['c-',quick],['p3c-',scenarios]]){
    for(const [key,topic] of Object.entries(tools)){
      const id=prefix+key;
      make(document.getElementById(id),topic,'calc:'+id);
    }
  }
  // Secondary lesson modules and interactive examples can cover a topic
  // different from their enclosing chapter (e.g. Greeks inside parity).
  const extras = {m2:['convexity'], m6:['ytm'], 's-depth':['s-auctions'],
    'o-parity':['tree','greeks','o-ivrank','rr']};
  for(const [id,keys] of Object.entries(extras)){
    const modules=document.querySelectorAll('#page-'+id+' .modules .module');
    keys.forEach((topic,i)=>make(modules[i+1],topic,'module:'+id+':'+topic));
  }
  const demos = {
    margin:'leverage', fair:'basisrate', book:'f-liquidity', fedwatch:'odds',
    macro:'multiple', internals:'s-confirm', trin:'s-tick', parity:'o-parity', bs:'o-bs',
    ivrank:'o-ivrank', devpoc:'a-developing', avwap:'a-avwap', footprint:'a-footprint',
    stats:'stats', ruin:'p-ruin', monte:'p-montecarlo'
  };
  document.querySelectorAll('.demo[data-demo]').forEach(el=>{
    make(el,demos[el.dataset.demo],'demo:'+el.closest('.page').id+':'+el.dataset.demo);
  });
  make(document.querySelector('#eventWorksheet'),'zscore','event');
  const worksheet=['rates','fx','basisrate','m21','map','m28','m27'];
  document.querySelectorAll('#page-daily .dailygrid .strip').forEach((el,i)=>{
    make(el,worksheet[i],'worksheet:'+i,heading(el).replace(/^\d+/, '').trim());
  });
  make(document.querySelector('.macro-header > div:first-child'),'monitor','monitor');
  document.querySelectorAll('.p3-lab-card').forEach(el=>make(el,labs[el.dataset.demo],'lab:'+el.dataset.demo));

  // Only observe grids that replace their children. Keep a selected guide on
  // refresh when its original topic is still present, even after a reorder.
  function enhance(){
    document.querySelectorAll('#roadmapGrid .road-card').forEach(el=>{
      const id=el.querySelector('.chapter-open').dataset.open;
      make(el,id,'road:'+id,el.querySelector('strong').textContent);
    });
    document.querySelectorAll('#p3FormGrid .p3-formula-card').forEach(el=>{
      const name=heading(el);
      make(el,formulas[name],'formula:'+name,name);
    });
    document.querySelectorAll('.macro-section,.macro-global,.macro-policy-card').forEach(el=>{
      const h=heading(el);
      make(el,macro[h],'macro:'+h,h);
    });
    document.querySelectorAll('.macro-card:not(.macro-stock-card)').forEach(el=>{
      const code=el.querySelector('.macro-card-code')?.textContent;
      make(el,instruments[code],'instrument:'+code);
    });
    document.querySelectorAll('#learnBody .card,#p3LearningWrap .card').forEach(el=>{
      const h=heading(el);
      make(el,sections[h],'learning:'+h,h);
    });
    if(active){
      const entry=entries.get(active);
      if(!entry?.button.isConnected || entry.target.hidden)dismiss();
      else if(!panel.isConnected || entry.button.getAttribute('aria-expanded')!=='true')show(entry,false);
      else reposition();
    }
    for(const [key,entry] of entries)if(!entry.button.isConnected)entries.delete(key);
  }
  const queue=()=>{
    if(queued)return;
    queued=true;
    requestAnimationFrame(()=>{queued=false;enhance();});
  };
  enhance();
  const observer=new MutationObserver(queue);
  for(const id of ['macroCards','roadmapGrid','page-mylearning','p3FormGrid']){
    const el=document.getElementById(id);
    if(el)observer.observe(el,{childList:true,subtree:true});
  }
  const grid=document.getElementById('p3CalcGrid');
  if(grid)observer.observe(grid,{attributes:true,attributeFilter:['hidden'],subtree:true});
})();
