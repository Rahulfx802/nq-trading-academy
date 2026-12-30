/* Independent, non-destructive study guides. No storage or lesson progress changes. */
(() => {
  'use strict';
  const labels = ['When to use it', 'What to look at', 'How to read / interpret', 'Practice example'];

  const page = {
    lessons: ['Start here for a structured study session.', 'Phase 0 and six study phases, 88 linked chapters and a case study at the end of each phase.', 'Study in sequence, explain the concept without notes, then attempt the quiz. Mark complete only when you can explain it.', 'Read the bond-yield lesson before studying curve inversion.'],
    calculators: ['While working through numerical examples or testing assumptions.', 'Units, editable inputs, result, formula and limitations.', 'Change one input at a time; compare the result against manual arithmetic. Defaults are examples, not live market inputs.', 'Try a 25-point stop in both NQ and MNQ and compare dollar exposure.'],
    quizzes: ['After completing a lesson, then again during revision.', 'Question type, explanations, best scores and weaknesses.', 'Answer before looking at the explanation; record why an incorrect answer was wrong.', 'Retake a bonds quiz after reviewing the price–yield relationship.'],
    mylearning: ['At the end of each study session or at the start of a weekly review.', 'Completion, quiz performance, notes, bookmarks, goals and backups.', 'Focus on weak topics, not just completion percentages. Progress is stored on this browser; export a backup periodically.', 'Revisit a low-scoring quiz, then export your progress.'],
    flashcards: ['For short daily active-recall practice after studying a lesson.', 'Question, due count, category filters and answer reveal.', 'Think of an answer first, then Show answer. Again/Hard schedule earlier review; Good/Easy schedule later. Ratings become available after reveal. Reset review history clears the log only. Reset card clears the mistaken card’s rating; Reset flashcard progress clears all flashcard ratings and history. Undo restores the most recent reset.', 'Try explaining 1 basis point before revealing the answer. Rate honestly, not by guessing.'],
    visuallab: ['When a graph or mechanism in a lesson is difficult to picture.', 'Sliders, axes, simulated paths and chart legends.', 'Change one variable at a time. Simulated data illustrates mechanics, not current market conditions or guaranteed outcomes.', 'Raise the yield slider and observe what happens to bond price.'],
    formulas: ['When solving a numerical exercise or checking a calculator.', 'Formula, variable definitions, units, worked example and source.', 'Use matching units and reproduce the worked example before substituting new inputs.', 'Convert 0.25 percentage points into 25 basis points before using a spread formula.']
  };
  const macro = {
    'Index futures':['Before US equity sessions and macro events.','NQ and ES prices, daily and selected-period moves.','Compare percentage moves, not point changes; contracts roll and quotes can be delayed.','Compare NQ and ES weekly percentage changes.'],
    'Rates & funding': ['Before studying Fed decisions, inflation releases or rate-sensitive NQ sessions.', '2Y vs 10Y, curve slope, real 10Y, EFFR and SOFR.', 'Compare 1D and selected-period changes in basis points. Rising yields can reflect growth, inflation or policy repricing; context matters.', 'A move from 4.10% to 4.35% is +25 bp, not +25%.'],
    'Currencies & volatility': ['Before reviewing a dollar move, volatility shock or major macro event.', 'DXY, EUR/USD, USD/JPY, VIX, VXN and MOVE.', 'Currency pairs have a direction; rising VIX/VXN/MOVE suggests greater implied volatility, not necessarily a down market.', 'USD/JPY falling means yen strengthening against the dollar.'],
    'Global central banks & yen carry': ['Before central-bank meetings or when cross-market conditions change.', 'Fed target range, actual Japanese call rate, ECB deposit rate and cross-country yields.', 'Compare the dates and definitions; policy targets and actual overnight rates are not identical. Regional yield gaps are context, not a signal.', 'Check whether a wider US–Japan gap came from US yields rising or Japan yields falling.'],
    'Yen carry unwind monitor': ['When yen appreciation and risk-asset stress happen together.', 'USD/JPY daily and weekly moves, matched-date yield gap and 60-day return correlation.', 'A falling pair means yen strength. Thresholds are illustrative; correlation varies over time and neither measure proves forced liquidation.', 'Compare a falling USD/JPY and a changing NQ correlation with other risk indicators.'],
  };
  const instruments = {
    '2s10s':['Yield-curve study','10Y minus 2Y in bp','Negative is inverted; an increasing spread is steepening.','10Y 4.5%, 2Y 4.8% = −30 bp.'],
    EFFR:['Fed policy monitoring','Published effective overnight rate','An actual transaction-based rate, not the target range.','Compare EFFR with the target range.'],
    TIPS:['Valuation and inflation study','10Y real yield','Real yields remove market-implied inflation compensation; liquidity matters too.','4.5% nominal minus 2.2% real = 2.3% breakeven.'],
    SOFR:['Funding-market study','Secured overnight rate','Compare with EFFR; quarter-end spikes can be technical.','A one-day spike need not imply a new policy rate.'],
    VXN:['Nasdaq volatility study','Nasdaq-100 implied volatility','Compare with VIX and recent range; not realized volatility.','A rise can accompany wider NQ swings.'],
    MOVE:['Bond-market risk study','Treasury option implied volatility','Higher MOVE reflects greater expected rate volatility, not direction.','Compare a MOVE jump with yield changes.'],
  };
  const calcWhen = ['Compare contract sizes for a fixed simulated risk budget.','Check a hypothetical trade’s risk against account equity.','Translate a hypothetical stop distance into price and dollars.','Compare outcomes across different initial risks.','Assess sample expectancy after estimated trading costs.','Compare gross profits with gross losses in a sample.','Explore model sensitivity to risk, win rate and payoff assumptions.','Calculate the percentage gain needed to recover from a drawdown.','Explore S&P 500 implied move assumptions.','Explore Nasdaq implied move assumptions over different horizons.','Measure curve slope and changes in bp.','Study inflation compensation using matched maturities.','Estimate how a rate shift affects a bond’s value.','Check bond price and yield-to-maturity consistency.','Study option sensitivity to spot, time, volatility and rates.','Infer model volatility from an observed option price.','Study illustrative gamma exposure at a given strike.','Explore estimated delta exposure under defined assumptions.','Learn how fair-value basis connects derivatives with their underlying.','Translate ticks, points and contract count into dollars.','Study compounding under hypothetical returns.','Explore path and drawdown uncertainty from hypothetical trade distributions.'];
  const labs = {
    1:['Bond lessons','Yield slider, price curve','Increasing yield reduces the present value of fixed payments.','Raise yield by 1 percentage point.'],
    2:['Discussion of curve inversion','Yields by maturity and spread','A negative 10Y–2Y spread means inversion; it does not time a recession.','Compare normal, flat and inverted curves.'],
    4:['Options Greeks study','Spot, strike, time, IV and Greeks','Each Greek measures sensitivity to one input, holding others fixed.','Move spot near the strike and observe gamma.'],
    5:['IV term-structure study','Strike, expiry and color scale','Different IVs can reflect risk premia and demand; the surface is illustrative.','Compare short and long expiry at the same moneyness.'],
    6:['Dealer exposure study','Strike bars and assumed sign','GEX depends on position assumptions; it is not proof of dealer positioning.','Change exposure assumptions and compare the shape.'],
    7:['Options smile/skew research','IV against moneyness','A steeper downside skew means higher priced downside IV, not a crash forecast.','Compare ATM IV and an out-of-money put.'],
    8:['Auction and volume-profile lessons','POC, VAH and VAL','POC is the highest-volume price bin; value area encloses a chosen volume share.','Compare a concentrated and dispersed profile.'],
    9:['Time-price opportunity study','Periods and value-area structure','TPO counts time at price, not actual traded volume.','Compare the TPO POC with simulated Volume Profile.'],
    10:['Order-flow study','Price and cumulative delta','Divergence may indicate absorption or differing flows; not confirmation alone.','Observe CVD rising while price is flat.'],
    11:['Footprint lessons','Bid/ask volumes and imbalance','An imbalance describes aggressive trading, not the next price move.','Compare buying imbalance and the resulting price response.'],
    12:['Order-book lessons','Resting liquidity and market-order size','Displayed depth can disappear; modeled fills are illustrative.','Increase order size and observe levels consumed.'],
    13:['Market participation study','A/D, TICK and TRIN','Broad participation may support a move; conflicting measures need context.','Compare a rising index with weak breadth.'],
    14:['Risk and uncertainty study','Simulated paths, endings and drawdowns','Different sequences can produce very different outcomes; assumptions drive results.','Run the same inputs twice and compare dispersion.']
  };
  const sections = {
    'Weak-Topic Identification':['After several quizzes','Low-scoring concepts','Revisit the relevant lesson and test again.','Review the lowest-score topic.'],
    'Export & Import Learning Data (JSON Backup)':['Before changing browser/device or clearing storage','Exported JSON backup','Keep a private backup; importing may replace current records.','Export after a weekly review.'],
  };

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
      const y=below+h<=window.innerHeight-12?below:above>=12?above:Math.max(12,window.innerHeight-h-12);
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
    title.textContent=entry.title+' — Guide';
    list.replaceChildren();
    entry.data.forEach((v,i)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=labels[i];dd.textContent=v;list.append(dt,dd);});
    panel.hidden=false;place(entry,reveal);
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

  function make(target,data,key,titleOverride){
    if(!target||!data)return;
    const previous=entries.get(key);
    if(previous?.button.isConnected&&previous.target===target)return;
    const button=document.createElement('button');button.type='button';button.className='usage-trigger';
    const label=titleOverride||heading(target)||key;
    button.title='Open guide: '+label;button.setAttribute('aria-label','Guide: '+label);
    button.setAttribute('aria-controls',panel.id);button.setAttribute('aria-expanded','false');
    target.classList.add('usage-anchor');target.append(button);
    const entry={key,target,button,data,title:label};
    entries.set(key,entry);
    button.addEventListener('click',()=>{if(active===key&&!panel.hidden)dismiss();else show(entry);});
  }
  function enhance(){
    for(const [id,data] of Object.entries(page)){
      const el=document.getElementById('page-'+id);
      if(el)make(el.querySelector(':scope > .page-header')||el,data,'page:'+id);
    }
    const monitor=document.querySelector('.macro-header > div:first-child');
    if(monitor)make(monitor,['At the start of your market-study session and before macro releases.','Current prices, observation dates, 1D change, selected 1W/1M/3M/1Y change and historical ranges.','Compare the same horizon across related series. A 30-second check reads the latest published snapshot; it does not make daily or delayed data live.','Select 1W and compare 2Y yields, DXY and VXN.'],'monitor');
    document.querySelectorAll('.macro-section,.macro-global').forEach(el=>{const h=heading(el);make(el,macro[h],'group:'+h,h);});
    document.querySelectorAll('.macro-policy-card').forEach(el=>{const h=heading(el);make(el,macro[h],'policy:'+h,h);});
    document.querySelectorAll('.macro-card:not(.macro-stock-card)').forEach(el=>{
      const code=el.querySelector('.macro-card-code')?.textContent;
      make(el,instruments[code],'instrument:'+code);
    });
    document.querySelectorAll('.p3-calc').forEach(el=>{const d=el.querySelector('.p3-calc-meta');const n=parseInt(heading(el),10);if(!d||!calcWhen[n-1]||d.querySelector('.usage-when'))return;const p=document.createElement('p');p.className='usage-when';const b=document.createElement('strong');b.textContent='When to use: ';p.append(b,calcWhen[n-1]);d.querySelector('summary').textContent='How to use · Formula, example & limitations';d.querySelector('summary').after(p);});
    document.querySelectorAll('.p3-lab-card').forEach(el=>{const n=parseInt(heading(el),10);make(el,labs[n],'lab:'+n);});
    document.querySelectorAll('#learnBody .card,#p3LearningWrap .card').forEach(el=>{const h=heading(el);make(el,sections[h],'learning:'+h);});
    // Reactive renders may replace the selected card and its parent grid.
    // Reattach only the same open guide; never open sibling/duplicate guides.
    if(active){
      const entry=entries.get(active);
      if(!entry?.button.isConnected)dismiss();
      else if(!panel.isConnected||entry.button.getAttribute('aria-expanded')!=='true')show(entry,false);
      else if(panel.classList.contains('usage-panel-float'))reposition();
    }
    for(const [key,entry] of entries)if(!entry.button.isConnected)entries.delete(key);
  }
  const queue=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;enhance();});};
  enhance();
  ['macroCards','dash','learnBody','page-mylearning','p3FlashBody','p3LabBody','p3FormBody','page-quizzes','page-calculators'].forEach(id=>{
    const el=document.getElementById(id);if(el)new MutationObserver(queue).observe(el,{childList:true,subtree:true});
  });
  document.addEventListener('DOMContentLoaded',queue,{once:true});
})();
