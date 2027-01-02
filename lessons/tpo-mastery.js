// Two simulated NQ sessions. All developing statistics use completed brackets only.
window.TpoMastery=(()=>{
 'use strict';
 const title='Market Profile Mastery';
 const refs=[
  ['Sierra Chart · TPO point of control, value area and initial balance','https://www.sierrachart.com/index.php?page=doc/StudiesReference/TimePriceOpportunityCharts.html'],
  ['TradingView · TPO construction, single prints and profile extremes','https://www.tradingview.com/support/solutions/43000713306-time-price-opportunity-tpo-indicator/'],
  ['Dalton, Jones & Dalton · Mind Over Markets, 2nd ed. · Day types pp. 19–27, openings pp. 63–73','https://www.wiley-vch.de/en?isbn=9781118531730&option=com_eshop&view=product'],
  ['Jim Dalton · Daily preparation and comparison of value','https://jimdaltontrading.com/routine/']
 ];
 const terms=[
  ['Time Price Opportunity (TPO)','One mark for a price row reached in one time bracket. A hundred visits in that bracket still earn one mark there.'],
  ['TPO point of control (TPOC)','The row touched by the most distinct brackets. A tie needs an explicit rule.'],
  ['TPO value area','A band grown from the TPOC to a chosen share of all letters. Its highest and lowest included rows are TPO VAH and TPO VAL.'],
  ['Initial balance (IB)','A fixed early range. With two 30-minute periods starting at 09:30 ET it is the high and low from 09:30 to just before 10:30.'],
  ['Range extension','A trade beyond a completed initial balance. Track the upside and downside separately.'],
  ['Single prints','Interior price rows touched by only one bracket, with repeated activity on both sides of the thin section. A later letter can erase the pattern.'],
  ['Excess tail','A taper of isolated letters at the edge of a profile. It suggests a test and retreat. Inspect later trade for confirmation.'],
  ['Poor high or low','An extreme shared by multiple brackets with little taper. A coarser price grouping can make separate prices look identical.'],
  ['One-timeframing','In the strict version here, each completed bracket makes a higher low on the way up, or a lower high on the way down.'],
  ['Value migration','A shift in the band of repeated activity. Compare both boundaries using the same profile settings.'],
  ['Double distribution','Two clusters of activity separated by a thin area. Later rotation through the gap can join them.']
 ];
 const cards=[
  ['A touches a row 14 times. D touches it once. What prints?','AD. The profile counted two half hours with activity there. It cannot recover the fifteen visits.'],
  ['Does a 70% TPO value area imply a 70% chance of a return?','No. The percentage is a target share of letters already observed. A forecast needs independent testing.'],
  ['Which line should stay fixed after B in this exercise?','The initial balance high and low. The developing TPOC and value edges can move.'],
  ['What would weaken a claim of higher acceptance after a break?','Later brackets back inside the old range, repeated prints in the thin zone and value moving back down.'],
  ['Why might TPOC and VPOC disagree?','Many small visits in different brackets can lead the TPO count while one busy burst elsewhere leads the contract count.'],
  ['How can a poor high vanish without another trade?','A change to finer row grouping can reveal that two brackets never reached the same exact high. Always check the underlying highs.'],
  ['What changes a day with upside extension into a two-sided extension?','A later trade below the initial balance low. The earlier upside extension stays on the record.'],
  ['What is the difference between open drive and open test drive?','A drive leaves the opening area quickly. A test drive probes a reference first, then leaves in the opposite direction.']
 ];
 const quiz=[
  ['The 09:30 bracket touches 21,600 six times. The 10:00 bracket touches it twice. How many TPOs are on that row at 10:30?','2','8','60','Each bracket can add only one letter to that row, regardless of repetitions.'],
  ['With an initial balance of 21,572–21,600, D trades at 21,624 and closes at 21,596. What is established?','A 24-point upside extension followed by a close inside','No extension because D closed inside','Acceptance above 21,600','The high records the excursion. Later activity distinguishes a brief test from sustained participation.'],
  ['The profile has 46 letters. Starting at the TPOC, the count goes from 31 to 35 on the next expansion. At a 70% target what do you use?','35 letters','31 letters','Exactly 32 letters','The target is 32.2. Whole rows keep the band contiguous and may take the count above target.'],
  ['A thin strip of D-only rows sits between two busy areas. H later touches one such row. What changes?','That row now has D and H. The untouched rows stay single','All D letters disappear','The order book must be empty there','Read the letters separately by price. D remains on the row, now alongside H.'],
  ['Yesterday’s TPO value covered 21,560–21,600. Today’s is 21,576–21,616. Which description is precise?','Overlapping value shifted higher','Completely separate higher value','Identical value','Both edges rose by 16, but 21,576 through 21,600 belongs to both bands.']
 ];
 const formulas=[
  ['Initial balance width','IB high − IB low','Use the high and low across the chosen opening brackets.','21,600 − 21,572 = 28 NQ points.'],
  ['Range extension above the IB','max(0, session high − IB high)','The upside test includes the highest trade after the IB forms. Reverse the subtraction for the downside using lows.','21,624 − 21,600 = 24 points, or 24 ÷ 28 ≈ 0.86 IB widths.'],
  ['TPO value coverage','100 × included letters ÷ all letters','Count complete rows inside the band. The percentage can exceed the target.','35 of 46 letters = 76.1% coverage.']
 ];
 // Four-point groups use their lower price as the label. In this illustration
 // the actual extremes also trade exactly at the displayed group labels.
 const core=[[4,10],[3,9],[6,10],[9,16]];
 const paths=[core.concat([[15,19],[14,18],[15,18],[13,17]]),core.concat([[9,16],[4,10],[3,8],[1,6]])];
 const letter=i=>'ABCDEFGH'[i];
 const px=i=>(21560+i*4).toLocaleString('en-US');
 const time=i=>new Date((570+30*i)*60000).toISOString().slice(11,16);
 const common=[
  [7,'Place the first letter','Read across 21,588. A touched this row at least once. Its seven letters down the screen mean seven rows traded in one half hour. With all counts tied the middle wins by convention.'],
  [10,'Freeze the first hour','A reached 21,600 and B pushed the low to 21,572. Mark the two blue edges. The initial balance is 28 points wide. Those references stay fixed even if price leaves them.'],
  [6,'Separate rotation from discovery','At 21,584 you now have ABC. C revisited the row and stayed within the first hour’s range. The auction is still revisiting familiar prices.'],
  [16,'Measure the test before judging it','D touches 21,624, which is 24 points above 21,600. The centre of activity is still below the break. Which rows would need more letters to show repeat business higher?']
 ];
 const lessons=[
  common.concat([
   [15,'Find the first return','At 21,620, E joins D. E stays above the first hour’s high. The D-only rows at 21,604–21,616 now sit between areas with repeat visits.'],
   [14,'Watch one thin row fill','F adds its letter to D at 21,616. One row has filled, while 21,604, 21,608 and 21,612 still have D alone. The lower cluster and upper cluster remain distinct.'],
   [9,'Look past the tie','21,596, 21,620 and 21,624 each have four letters. Our midpoint tie rule keeps the TPOC at 21,596. The new high did not automatically drag the busiest row higher.'],
   [15,'See value migrate','21,620 now has DEFGH. It wins the tie with 21,624 by distance to the profile midpoint. Only D remains at 21,604 and 21,608. Switch to Contracts to see whether the largest volume followed.']
  ]),
  common.concat([
   [16,'Question a flat top','E reaches the same high as D. Both letters now sit at 21,624. Inspect the actual highs before calling this a poor high. Equal row labels can hide a small difference.'],
   [9,'Follow the return inside','F trades down to 21,576. Look at ABCDEF on 21,596. Business has returned to the old range despite the earlier high. The upper extension still counts.'],
   [3,'Distinguish a touch from a break','B and G share 21,572. G tested the first hour’s low exactly. There is no downside extension yet. What would count as one?'],
   [1,'Check both sides','H trades down to 21,564. That adds eight points below the IB after 24 above. H alone covers the bottom two rows. A later rebound would strengthen a rejection reading. The session is still open.']
  ])
 ];
 function profile(path,k){
  const brackets=paths[path].slice(0,k+1),rows=Array.from({length:20},(_,i)=>({i,visits:[],vol:0}));
  brackets.forEach(([lo,hi],j)=>{
   for(let i=lo;i<=hi;i++){
    rows[i].visits.push(j);
    // Separate illustrative contract counts, never inferred from letter counts.
    rows[i].vol+=340+((i*199+401*j)%870)+(i===8?2060:0)+(i===15?410:0);
   }
  });
  const active=rows.filter(r=>r.visits.length),min=active[0].i,max=active.at(-1).i,mid=(min+max)/2;
  const best=fn=>active.reduce((a,b)=>fn(b)>fn(a)||fn(b)===fn(a)&&Math.abs(b.i-mid)<Math.abs(a.i-mid)?b:a).i;
  const poc=best(r=>r.visits.length),vpoc=best(r=>r.vol);
  const n=i=>rows[i]?.visits.length||0;
  const total=active.reduce((x,r)=>x+r.visits.length,0);
  let low=poc,high=poc,included=n(poc);
  const steps=[px(poc)+' starts with '+included];
  while(included*10<total*7){
   const a=n(low-1),b=n(high+1),added=[];
   if(a>=b){included+=a;added.push(px(--low)+' (+'+a+')')}
   if(b>=a){included+=b;added.push(px(++high)+' (+'+b+')')}
   steps.push(added.join(' and ')+' → '+included);
  }
  return {active,rows,poc,vpoc,total,low,high,included,steps,min,max};
 }
 const button=(id,label,on=false,disabled=false)=>`<button type="button" class="btn" data-tpm="${id}" ${disabled?'disabled':''} ${on===null?'':`aria-pressed="${on}"`}>${label}</button>`;
 function lab(path=0,k=0,mode=0,focus=null){
  const {active,rows,poc,vpoc,total,low,high,included,steps,min,max}=profile(path,k);
  const [spot,hint,why]=lessons[path][k],selected=focus??spot;
  const r=rows[selected],touched=r.visits.map(letter).join(''),p=paths[path][k];
  const rowHtml=active.slice().reverse().map(({i,vol,visits})=>{
   const tags=[k>0&&i===10?'IBH':'',k>0&&i===3?'IBL':'',i===high?'VAH':'',i===low?'VAL':'',i===poc?'POC':'',mode===2&&i===vpoc?'VPOC':''].filter(Boolean);
   const letters=visits.map((j,a)=>`<i class="${j===k?'tm-new':''}" style="grid-column:${(mode===0?j:a)+1}">${letter(j)}</i>`).join('');
   const cells=mode===2?`<span class="tm-hist" style="--tm-fill:${100*vol/rows[vpoc].vol}%">${vol.toLocaleString('en-US')}</span>`:`<span class="tm-cells">${letters}</span>`;
   return `<button type="button" data-tpm="row${i}" class="tm-row${i===poc?' tm-poc':''}${i>=low&&i<=high?' tm-va':''}" aria-pressed="${i===selected}"><span>${px(i)}</span>${cells}<span>${visits.length}</span><span class="tm-tags">${tags.map(s=>`<b>${s}</b>`).join('')}</span></button>`;
  }).join('');
  return `<div class="tm-body" data-path="${path}" data-k="${k}" data-mode="${mode}" data-focus="${selected}">
   <div class="tm-picks">${button('path0','Session 1',!path)}${button('path1','Session 2',!!path)}${button('mode0','Split',!mode)}${button('mode1','Packed',mode===1)}${button('mode2','Contracts',mode===2)}</div>
   <div class="tm-steps">${paths[path].map((_,j)=>button('step'+j,letter(j),k===j)).join('')}</div>
   <div class="tm-controls">${button('prev','← Back',null,!k)}<strong>${letter(k)} · ${time(k)}–${time(k+1)} ET</strong>${button('next',k===7?'Reset':'Next →',null)}</div>
   <div class="tm-grid">
    <div class="tm-chart">
     <div class="tm-header"><span>NQ · SIM</span><span>${mode===2?'Contracts':mode===1?'TPOs':'Time →'}</span><span>#</span><span>Levels</span></div>
     ${rowHtml}
     <div class="tm-key">${mode===2?'Blue bars show total contracts. VAH, VAL and POC still use letters.':'Teal marks '+letter(k)+'. Blue shading marks TPO value.'} Gold outlines your row. # counts letters.</div>
    </div>
    <div class="tm-read">
     <div class="tm-stats">${[['TPO VAH',px(high)],['TPOC',px(poc)],['TPO VAL',px(low)],['Session high',px(max)],['Session low',px(min)],['VPOC',px(vpoc)]].map(([n,v])=>`<span>${n}<strong>${v}</strong></span>`).join('')}</div>
     <div class="tm-guide" aria-live="polite"><b>${hint}</b><p>${why}</p></div>
     <div class="tm-probe"><strong>${px(selected)} · ${touched}</strong><p>${r.visits.length} of ${k+1} brackets visited this row. They traded ${r.vol.toLocaleString('en-US')} contracts here. ${r.visits.includes(k)?'This bracket added one letter.':'This bracket missed it.'}</p>${button('guide','Show focus row',null,selected===spot)}</div>
    </div>
   </div>
   <details><summary>Check the maths after ${letter(k)} · ${included} of ${total} letters</summary>
    <p>${letter(k)} reached ${px(p[0])}–${px(p[1])}. That adds ${p[1]-p[0]+1} marks. ${k?'The first hour stays at 21,572–21,600. Extension so far measures '+Math.max(0,(max-10)*4)+' points up and '+Math.max(0,(3-min)*4)+' down.':'The initial balance needs B.'}</p>
    <p>Target = ${total} × 0.70 = ${(total*.7).toFixed(1)}. Start with the busiest row, compare its neighbours and add the busier side. Add both if tied. Repeat until you reach or pass the target.</p>
    <ol>${steps.map(x=>'<li>'+x+'</li>').join('')}</ol>
    <p>Coverage is ${included} ÷ ${total} = ${(100*included/total).toFixed(1)}%. The included rows run from ${px(low)} to ${px(high)}. The TPOC tie rule picks the row closest to the midpoint of the current range, then the lower row.</p>
   </details></div>`;
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-tpm]');if(!b)return;
  const old=b.closest('.tm-body');
  if(!old)return;
  const action=b.dataset.tpm;
  let {path,k,mode,focus}=old.dataset;
  path=+path;k=+k;mode=+mode;focus=+focus;
  if(action.startsWith('row'))focus=+action.slice(3);
  else if(action.startsWith('mode'))mode=+action.slice(4);
  else{
   focus=null;
   if(action.startsWith('path'))path=+action.slice(4);
   if(action.startsWith('step'))k=+action.slice(4);
   if(action==='prev')k=Math.max(0,k-1);
   if(action==='next')k=(k+1)%8;
  }
  const wrap=old.parentElement;
  const keep=old.querySelector('details').open;
  wrap.innerHTML=lab(path,k,mode,focus);
  wrap.querySelector('details').open=keep;
  const target=wrap.querySelector(`[data-tpm="${action}"]`);
  (target?.disabled?wrap.querySelector(`[data-tpm="step${k}"]`):target)?.focus({preventScroll:true});
 });

 const pairs=(list)=>`<dl class="tm-pairs">${list.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
 const openings=[
  ['Open drive','21,600 → 21,612 → 21,628. Price leaves the opening area quickly and holds away. A sustained move back across the open weakens this reading.'],
  ['Open test drive','21,600 → 21,592 → 21,620. A short probe tests yesterday’s value edge before a sustained move the other way. Identify the reference before the test.'],
  ['Open rejection reverse','21,600 → 21,628 → 21,584. A substantial opening move fails, crosses the open and attracts activity on the opposite side. A small pullback alone is insufficient.'],
  ['Open auction','21,600 → 21,608 → 21,594 → 21,604. Price repeatedly crosses the open. Rotation inside yesterday’s range revisits known territory. Rotation outside can build a fresh area of agreement.']
 ];
 const types=[
  ['Normal','A relatively wide first hour contains most of the day. Later brackets overlap and add little distance.'],
  ['Normal variation','The first hour gives way on one side. Price then rotates around a larger range. Check where the later letters accumulate.'],
  ['Trend','Successive ranges keep shifting in one direction. Pullbacks overlap less and the close is near an extreme. A single breakout is too little evidence.'],
  ['Double-distribution trend','A first cluster forms, a quick move leaves a thin middle and a new cluster forms away from the first. Compare Session 1 after H.'],
  ['Nontrend','The first hour is comparatively small and the whole day stays compressed. Use recent sessions of comparable length to decide what counts as small.'],
  ['Neutral','Price extends both above and below the initial balance. A close near the middle differs from a neutral extreme finish near one end. Compare Session 2 after H, before a final classification.']
 ];
 function html(){return `<section class="card tpm">
 <div class="teach-tag">Market Profile Mastery · NQ workshop</div>
 <h4>Where did the market keep coming back?</h4>
 <p>Picture a visitor log with one page for each price. Every half hour gets a letter. Ten visits at 09:45 earn a single A. A brief return at 10:05 earns B. Reading <b>AB</b> tells you two different half hours reached this price. It cannot tell you whether traders stayed for two seconds or twenty minutes.</p>
 <p>That letter is a <b>Time Price Opportunity</b>. Read up and down for distance, across for repeat visits. A volume profile asks how many contracts changed hands instead. You can get a different answer from each chart.</p>
 <h4>01 · Build the day as each half hour closes</h4>
 <p>Start with Split to keep each letter in its own time column. Packed slides the letters together so you can compare widths. Tap a row to read it. Advance through D, make a prediction, then compare E through H across both sessions.</p>
 <p class="tm-small">Simulated NQ · 09:30–13:30 New York time. These are the first four hours of a cash-session study. Each row groups four points, so 21,600 covers 21,600.00 through 21,603.75. Every group between each bracket’s high and low traded. We placed the exact highs and lows at row labels to simplify measurement. Use actual prices for live extremes.</p>
 <div class="tm-lab">${lab()}</div>
 <h4>02 · Read the levels in the right order</h4>
 <p><b>First, mark the edges.</b> The initial balance (IB) is the first hour in this exercise. IBH and IBL are its high and low. B completes it. The day’s high and low can continue to change. A price of 21,624 extends the high by 24 points even if price immediately falls back inside.</p>
 <p><b>Next, find the widest row.</b> The TPO point of control (TPOC, shown as POC) counts brackets. The volume point of control (VPOC) counts contracts. At H in Session 1, select Contracts. The heaviest row is 21,592, even though 21,620 has more letters. A few large transactions can outweigh repeated smaller ones.</p>
 <p><b>Then inspect the blue band.</b> The upper and lower rows of TPO value are VAH and VAL. At B the target is 70% of 14 letters, or 9.8. Starting at 21,584, the rows on either side both have two marks. Adding both gives six. The next pair adds four, reaching ten. Value now spans 21,576–21,592. Open the maths below any chart to see each addition.</p>
 <p>Here we use Sierra Chart’s single-row comparison and include both sides on ties. Different platforms may compare pairs or stop before overshooting the target. The percentage describes the observed distribution. It gives no probability that price will return tomorrow.</p>
 <h4>03 · Find the thin places and test your interpretation</h4>
 ${pairs([
  ['Interior single prints','At D, the upper rows are still at the edge. Wait for a second cluster. At E in Session 1, D-only rows sit between two busy areas. A later visit adds a letter and removes that row from the thin strip. A single letter can still contain heavy volume.'],
  ['Excess at an extreme','At H in Session 2, two bottom rows show H alone. That is a possible buying tail if price retreats and later brackets stay higher. A string of isolated letters at the high after a retreat is a possible selling tail. Check finer bars for the sequence.'],
  ['Poor high or low','Two aligned extremes can form a flat edge. Compare D and E highs in Session 2. A repeated extreme gives you a level to monitor. There is no deadline or obligation for a revisit.'],
  ['Rotation and one-timeframing','In rotation, later ranges repeatedly overlap familiar prices. In a strict upward sequence, lows rise each bracket. Lows of 21,580, 21,588 and 21,596 qualify. Another 21,596 interrupts that sequence without proving a reversal. For a downward sequence, compare highs.']
 ])}
 <h4>04 · Put the open on yesterday’s map</h4>
 <p>Suppose yesterday’s low was 21,540, VAL 21,560, TPOC 21,576, VAH 21,592 and high 21,620. Mark the overnight high and low separately. Compare today’s open with both yesterday’s value and its full range.</p>
 ${pairs([
  ['21,576 · Inside value','Look for trading across the old centre. If later letters build beyond 21,592, revisit the idea that the market is staying balanced.'],
  ['21,608 · Above value, inside range','Track 21,592 below and 21,620 above. Repeated visits above value differ from one push that quickly returns inside.'],
  ['21,632 · Above the entire range','Check whether the old high holds on a retest. Several new letters below 21,620 weaken an outside-acceptance reading. Reverse the logic for a lower open.']
 ])}
 <details><summary>Four opening behaviours · follow the order of prices</summary><p>Use a short-interval chart or tape to verify the sequence. A finished A column alone cannot tell you which extreme came first.</p>${pairs(openings)}</details>
 <details><summary>Six day types · classify after observing the session</summary><p>These are descriptive conventions. A developing profile can change families. State both the evidence and the observation that would change your mind.</p>${pairs(types)}</details>
 <details><summary>Compare sessions, split distributions and troubleshoot mismatches</summary>
 <p><b>Value migration.</b> If both edges rise but today’s VAL stays below yesterday’s VAH, the bands can overlap. If today’s VAL clears yesterday’s VAH, the value bands separate. A new price high alone tells you neither.</p>
 <p><b>Split or merge deliberately.</b> For a scheduled release, keep the full session and inspect before and after separately. Merge several comparable balanced sessions to examine longer-term acceptance. A composite can bury a recent shift. Decide the windows before evaluating a result.</p>
 <p><b>Check the settings.</b> Match the contract month, time zone, session boundaries, half-hour alignment, ticks per row, value percentage and tie procedure. A four-point NQ group combines 16 quarter-point ticks. Narrowing it can reveal gaps that wider rows hide. Keep overnight trade separate if that was your original convention.</p>
 </details>
 <h4>05 · Practise a live read without hindsight</h4>
 <p>Freeze Session 1 after D. Say which edge broke, by how far, where the TPOC is, and what evidence you still need. Switch to Session 2 at D. The answers should be identical. Now reveal one letter at a time.</p>
 <details><summary>Check your explanation</summary>
 <p>D tested 24 points above IBH. The TPOC was 21,596, four points below IBH. In Session 1 later brackets overlap above the high. In Session 2, E reaches back inside the IB and F rotates lower. The early extension alone could not distinguish the outcomes.</p>
 <p>For your next replay, record the time, the level tested, the new letters and the developing value area. Use footprint and volume to check the activity behind those visits. A letter alone cannot identify who initiated the trades or how many orders were waiting.</p></details>
 </section>`}
 return {title,terms,cards,quiz,formulas,refs,html};
})();

