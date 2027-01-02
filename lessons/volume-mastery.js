// Yesterday is fixed at 09:30–16:00 ET. The next morning is revealed incrementally.
// Synthetic NQ rows run from low to high, one eight-point band per row.
window.VolumeMastery=(()=>{
'use strict';
const title='Volume Profile Mastery';
const refs=[
 ['Sierra Chart · Volume POC, ties and value area calculation','https://www.sierrachart.com/index.php?page=doc/StudiesReference/TimePriceOpportunityCharts.html#VolumeValueArea'],
 ['Sierra Chart · Volume by Price settings and data resolution','https://www.sierrachart.com/index.php?ID=141&page=doc%2FStudiesReference.php'],
 ['TradingView · Profile types, inputs and a different value area convention','https://www.tradingview.com/support/solutions/43000502040-volume-profile-indicators-basic-concepts/']
];
const terms=[
 ['Volume point of control (VPOC)','The price row with the most executed volume in the selected window. A grouped row covers several prices.'],
 ['Volume value area high (VAH)','The upper edge of the highest row included by the volume value area calculation.'],
 ['Volume value area low (VAL)','The lower edge of the lowest row included by the volume value area calculation.'],
 ['Previous day high and low (PDH, PDL)','The highest and lowest prices traded in your chosen prior session. Mark the hours used.'],
 ['High volume node (HVN)','A local bulge in contracts traded at nearby prices. Several can appear in one profile.'],
 ['Low volume node (LVN)','A local dip in executed volume relative to nearby rows. Check whether more trades fill it on a revisit.'],
 ['Developing VPOC','The busiest row using only trades recorded up to the observation time. Later trades can change the leader.'],
 ['Composite volume profile','One profile formed by adding volumes at matching prices across selected sessions.'],
 ['Double distribution','Two clusters of volume with a relatively thin area between them. Each cluster can have its own local center.'],
 ['Untested POC','A prior point of control that price has yet to revisit under your chosen session and row rules. Also called a naked POC.']
];
const cards=[
 ['Could a 70% value area cover 76% of the volume?','Yes. If the calculation accepts whole rows until the target is met, the last row can push coverage above 70%.'],
 ['Yesterday’s VAH was 21,520 and PDH was 21,560. How do you classify a 21,540 open?','Above prior value, inside the prior range. Price has yet to trade through the prior high today.'],
 ['What do the D, P and b outlines describe?','D has a central bulge, P concentrates trade near the top and b concentrates it near the bottom. The profile alone cannot identify motives.'],
 ['Why can an LVN sit inside a value area?','A contiguous calculation can include a thin bridge while expanding from the POC toward a second busy cluster.'],
 ['How can you check whether a prior edge is holding?','Record the test, where the bar closes, where new volume trades and what happens on a revisit. A wick alone gives limited evidence.'],
 ['Does a busy row prove that buy orders are waiting there now?','No. The row totals past executions. Check current displayed depth and actual new fills separately.'],
 ['Why did my visible-range POC move when I zoomed?','You changed which trades went into the histogram. Freeze a session or fixed range for a repeatable comparison.'],
 ['A thin profile slopes across the screen. Which way did the session travel?','The histogram alone cannot tell you. Restore the time axis and inspect the sequence of prices.']
];
const quiz=[
 ['VAH is 21,519.75 and PDH is 21,559.75. Where does 21,530 open?','Above value inside the prior range','Above the entire prior range','Inside the prior value area','It exceeds the value edge but remains below the prior extreme.'],
 ['What can you conclude from a P-shaped volume profile alone?','More volume clustered near the upper end','Short covering caused the rise','The next open must be higher','The histogram counts executions by price. It cannot identify why participants traded.'],
 ['From a POC of 400 contracts, the next row below has 170 and the one above has 220. Which is included next under the one-row rule?','220 above','170 below','Both automatically','Take the larger neighbor and retain the other for the next comparison.'],
 ['Which observation best supports acceptance above yesterday’s VAH?','Repeated closes and substantial new volume above it','A single high one tick above it','A large bid that vanished without a trade','Repeated trading and a retest give more evidence about where business is building.'],
 ['Two busy zones surround a thin valley. What should you check on the next visit?','Whether volume starts to accumulate in the valley','Whether price must skip every thin row','Whether a second POC guarantees a reversal','The current distribution can change. A prior LVN is a historical observation.'],
 ['Which profile can you fairly use at 10:00 to study a 10:00 decision?','Today’s profile through 10:00','Today’s finished session histogram','Tomorrow’s first-hour profile','A developing profile excludes later trades that would leak the outcome.']
];
const formulas=[
 ['Volume value area coverage','100 × included contracts ÷ total contracts',['Use one profile with positive total volume. The displayed area can exceed its target.'].join(''),'760 of 1,000 contracts gives 76%.'],
 ['Volume profile row share','100 × row contracts ÷ total contracts','Use matching time windows and price grouping. Count each matched contract once.','36,000 of 300,000 contracts gives a 12% share.'],
 ['Distance from prior VAH in NQ ticks','(latest price − prior VAH) ÷ 0.25','A positive result places the latest trade above the upper boundary.','21,521.00 minus 21,519.75 gives 1.25 points, or five ticks.']
];
const shapes=[["D · Balanced",[5,9,11,19,28,41,54,64,51,39,26,18,12,7,3]],["P · Upper shelf",[3,6,5,7,6,7,10,12,17,38,57,68,54,34,13]],["b · Lower shelf",[11,22,47,62,54,40,28,12,9,7,8,6,5,4,3]],["Double distribution",[6,14,29,56,43,25,9,4,12,24,40,52,39,20,8]],["Thin · Staircase",[4,12,9,16,12,15,18,13,17,16,19,15,21,14,7]],["Triple distribution",[9,28,42,26,9,6,29,49,27,9,5,24,43,26,7]]];
// Open, then three [high, low, close, volume] five-minute observations.
const cases=[
 [
 'Find the long gold row in the middle. Volume tapers in both directions. Yesterday most trade clustered near the center. Start by checking whether today can build a different center.',
 21508.75,[[21527,21504,21523.50,6380],[21526,21513,21515.25,7124],[21518,21498,21500.75,5841]],
 ['The first trade is in yesterday’s value area. Mark the ceiling before you watch any new bars.','The close clears yesterday’s upper value edge. The volume below the candle covers its entire range. You cannot assign all of it to the breakout.','The next close slips back into value. A second close outside would have told a different story. Watch whether the next attempt can recover the edge.','The next high stays below the edge and the close reaches yesterday’s busiest band. That sequence supports a failed excursion. A recovery above the edge would weaken that interpretation.'],10
 ],
 [
 'A wide upper shelf sits above a thin lower stem. A rising auction and short covering are possible stories. Only the concentration is visible here. Check where the next opening trades relative to the entire range.',
 21567.25,[[21573,21556,21562.25,8281],[21564,21548,21549.50,8978],[21554,21531,21534.25,6361]],
 ['The open clears yesterday’s high. A prior high and a prior upper value boundary are separate tests.','The wick dips into the old range. The close is back above the prior high. One recovery cannot establish lasting acceptance.','The high fails to extend. Price closes below the old high and even below the top of prior value. The outside opening is losing support.','An attempt above the value edge rolls back down to the large upper shelf. Compare this with an alternative where the prior high held on two tests.'],14
 ],
 [
 'Most volume sits low, with only a narrow stem above. A story about longs liquidating needs other evidence. Focus on how the next session behaves near the low.',
 21448.25,[[21452,21434,21437.75,7479],[21449,21436,21447.25,9075],[21471,21443,21468.50,8921]],
 ['Below prior value, still above the prior low. A low opening alone says little about the next direction.','Selling reaches a fresh low and the first bar closes under the prior low. Mark today’s low separately.','The second low is higher and the close regains the prior range. It remains below the value edge. Recovery of one level does not imply recovery of both.','The third close returns to yesterday’s busy lower band. Repeated closes under the prior low would instead have supported continued movement away from value.'],0
 ],
 [
 'Two bulges are linked by a thin middle. A continuous value area can span that quiet bridge. Compare the two busy rows separately before treating the entire shaded region alike.',
 21471.75,[[21497,21466,21495.25,6895],[21518,21493,21514.50,7233],[21535,21505,21529.25,8781]],
 ['Start in the lower cluster. The thin band around 21,500 lies between two local peaks.','Price approaches the thin bridge. The first close stays just below its lower boundary.','Price closes above the bridge. The candle does not tell you whether trades were concentrated in that band. Check a developing profile or footprint.','The next low holds above the bridge and the close reaches the upper bulge. A return through the bridge would weaken this higher-location reading.'],7
 ],
 [
 'Several small shelves are spread across the range. Yesterday’s price tape is needed to check whether a directional move, repeated rotations or another sequence produced this outline. The POC only narrowly beats its neighbors.',
 21548.50,[[21563,21543,21561.25,7685],[21566,21557,21563.50,5506],[21575,21560,21572.25,8812]],
 ['The open is near the upper value edge. Locate the old high just above it.','Price clears the old high. A small close beyond that line is only a first observation.','The wick retests the old range and the close remains outside. The old high is a more immediate reference than the distant lower value edge.','The full bar now trades above yesterday’s high. This gives stronger evidence of a change in location. A later return inside the old range would warrant reassessment.'],12
 ],
 [
 'Three busy shelves create two valleys. A common cause of this picture is combining multiple sessions. Here the example uses just one day. Split the day into smaller windows to recover the order in which the shelves formed.',
 21539.25,[[21544,21519,21522.25,6102],[21526,21499,21504.25,8327],[21513,21496,21502.50,7524]],
 ['Start in the high cluster. Identify the upper valley before looking lower.','The first bar closes in the thin band between the upper and central shelves. Ask whether it will spend more time there.','The second bar tests the central cluster. The first valley has been crossed, but there is another below.','Price overlaps the middle shelf again. There is no evidence yet that it must traverse the second valley. Watch for a new local volume peak or a break away.'],10
 ]
];
const pretty=n=>n.toLocaleString('en-US'), px=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const lo=i=>21440+i*8, hi=i=>lo(i)+7.75;
const band=i=>px(lo(i))+'–'+px(hi(i));
function bounds(v,target){
 const sum=v.reduce((a,b)=>a+b),mid=(v.length-1)/2;
 const poc=v.reduce((p,x,i)=>x>v[p]||(x===v[p]&&Math.abs(i-mid)<Math.abs(p-mid))?i:p,0);
 let l=poc,h=poc,n=v[poc];
 const log=['Begin at '+pretty(lo(poc))+' with '+pretty(n)+' contracts.'];
 while(n*100<sum*target){
   const below=v[l-1]??-1,above=v[h+1]??-1;
   if(below>=above)n+=v[--l];
   if(above>=below)n+=v[++h];
   log.push('Below '+(below<0?'—':pretty(below))+' · Above '+(above<0?'—':pretty(above))+' → '+(below===above?'take both':below>above?'take lower':'take higher')+' → '+pretty(n)+' included.');
 }
 return {l,h,poc,sum,n,log};
}
function current(s){
 const [k,step,target,focus]=s,[name,values]=shapes[k],v=values.map(n=>n*1000);
 const [intro,o,bars,notes,initial]=cases[k],{l,h,poc,sum,n,log}=bounds(v,target);
 const seen=bars.slice(0,step),last=seen.at(-1)?.[2]??o;
 const high=Math.max(o,...seen.map(b=>b[0])),low=Math.min(o,...seen.map(b=>b[1]));
 const i=focus<0?initial:focus;
 const tag=r=>[r===14?'PDH':'',r===h?'VAH':'',r===poc?'VPOC':'',r===l?'VAL':'',r===0?'PDL':''].filter(Boolean).join(' ');
 const compare=x=>x>hi(14)?'above prior high':x<lo(0)?'below prior low':x>hi(h)?'above value, inside prior range':x<lo(l)?'below value, inside prior range':'inside prior value';
 const y=x=>18+(21576-x)*304/152,xx=j=>233+31*j,txt=(x,y,v,color='#aec3db',a='start')=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="${a}">${v}</text>`;
 let chart=txt(0,11,'PRIOR NQ · 8 PT ROWS')+txt(277,11,'TODAY · ET','#aec3db','middle');
 for(let r=14;r>=0;r--){
   const yy=y(hi(r)),col=r===poc?'#ffc468':r>=l&&r<=h?'#34c8ad':'#52769e';
   chart+=`<g data-vm-row="${r}"><rect x="0" y="${yy-1}" width="209" height="16" fill="${i===r?'#314765':'transparent'}"/><rect x="59" y="${yy+1}" height="12" width="${91*v[r]/v[poc]}" fill="${col}"/>${txt(54,yy+11,pretty(lo(r)),'#d5e2ef','end')}${txt(207,yy+11,tag(r),col,'end')}</g>`;
   if(i===r)chart+=`<rect x="1" y="${yy-1}" width="207" height="16" stroke="#fff" fill="none" pointer-events="none"/>`;
 }
 for(const [x,col] of [[hi(14),'#849dbc'],[lo(0),'#849dbc'],[hi(h),'#34c8ad'],[lo(l),'#34c8ad'],[lo(poc),'#ffc468']]){
   chart+=`<path d="M210 ${y(x)}H335" stroke="${col}" stroke-dasharray="3 3"/>`;
 }
 chart+=`<circle cx="216" cy="${y(o)}" r="3.5" fill="#fff"/>`;
 for(let j=0;j<3;j++){
   const x=xx(j);
   chart+=txt(x,346,['35','40','45'][j],j===step-1?'#fff':'#98aec9','middle');
   if(!seen[j])continue;
   const [b,a,c,q]=seen[j],open=j?seen[j-1][2]:o,col=c>open?'#3fdcb0':'#ff7b8f';
   chart+=`<path d="M${x} ${y(a)}V${y(b)}" stroke="${col}" stroke-width="1.4"/><rect x="${x-8}" y="${y(Math.max(open,c))}" width="16" height="${Math.max(1,Math.abs(y(c)-y(open)))}" fill="${col}"/><rect x="${x-8}" y="${380-q/330}" width="16" height="${q/330}" fill="${col}" opacity=".8"/>`;
 }
 chart+=txt(203,346,'09','#98aec9','end')+txt(203,373,'5m VOL','#98aec9','end');
 chart+=`<circle cx="${step?xx(step-1):216}" cy="${y(last)}" r="5" fill="none" stroke="white" stroke-width="1.5"/>`;
 const button=(a,label,on)=>`<button class="btn" type="button" data-vm="${a}" aria-pressed="${on}">${label}</button>`;
 return `<div class="vm-controls">${shapes.map(([x],j)=>button('case'+j,x,k===j)).join('')}</div>
 <p>${intro}</p>
 <div class="vm-layout"><div class="vm-panel"><svg viewBox="0 0 340 385" role="img" aria-label="${name}. Prior VPOC ${band(poc)}. Latest price ${px(last)}.">${chart}</svg>
 <label>Inspect a row<select data-vm-inspect aria-label="Inspect prior price band">${v.map((x,r)=>`<option value="${r}" ${i===r?'selected':''}>${band(r)} · ${pretty(x)} ${tag(r)}</option>`).reverse().join('')}</select></label>
 <div class="vm-picked">${band(i)} · ${pretty(v[i])} contracts · ${(100*v[i]/sum).toFixed(1)}% of volume. ${i===poc?'The busiest band.':v[i]<v[i+1]&&v[i]<v[i-1]?'A local valley. Less traded here than in either neighboring row.':v[i]>v[i+1]&&v[i]>v[i-1]?'A local peak. Both neighbors traded less.':i>=l&&i<=h?'Part of the continuous value area.':'Outside the selected value area.'}</div></div>
 <div class="vm-notes"><div class="vm-caption">Yesterday · ${pretty(sum)} contracts</div>
 <div class="vm-list">${[['PDH',px(hi(14))],['VAH',px(hi(h))],['VPOC',band(poc)],['VAL',px(lo(l))],['PDL',px(lo(0))]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <div class="vm-caption">Today · reveal one five-minute bar at a time</div>
 <div class="vm-controls vm-clock">${['09:30','09:35','09:40','09:45'].map((x,j)=>button('step'+j,x,step===j)).join('')}</div>
 <div aria-live="polite"><p><b>${step?'Close':'Open'} ${px(last)}</b> · ${compare(last)}.</p>
 <div class="vm-list">${[['High so far',px(high)],['Low so far',px(low)],['Last 5m volume',step?pretty(seen.at(-1)[3]):'Await first bar']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <p>${target===70?notes[step]:'The candles and executions are unchanged. Only the definition of value moved. Compare this location with the 70% setting to rejoin the walkthrough.'}</p></div>
 <div class="vm-controls">${[60,70,80].map(t=>button('target'+t,t+'% value',target===t)).join('')}</div>
 <p>Target ${pretty(sum*target/100)} · Included ${pretty(n)} contracts (${(n*100/sum).toFixed(1)}%).</p>
 <details><summary>Trace every row added</summary><ol>${log.map(line=>'<li>'+line+'</li>').join('')}</ol></details></div></div>`;
}
function lab(){
 return `<section class="vm-lab" data-vm-state="0,0,70,-1"><h4>Six shapes · Six opening tests</h4>
 <p>Read the prior session on the left. The row label is its lowest price. Gold marks the busiest band, teal fills the rest of value and blue shows the tails. Select a row to inspect its exact limits.</p>
 <p>Today starts at the white dot. Advance the clock to follow the white ring at each close. The short columns below show contracts traded in each five-minute bar. The three time labels mean 09:35, 09:40 and 09:45 ET. All prices and volumes are simulated.</p>
 <div class="vm-body">${current([0,0,70,-1])}</div></section>`;
}
function update(root,s,restore){
 const body=root.querySelector('.vm-body');
 root.dataset.vmState=s.join(',');
 body.innerHTML=current(s);
 if(restore)body.querySelector(restore)?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-vm],[data-vm-row]');if(!b)return;
 const root=b.closest('.vm-lab');if(!root)return;
 const s=root.dataset.vmState.split(',').map(Number),a=b.dataset.vm;
 if(!a)s[3]=+b.dataset.vmRow;
 else if(a.startsWith('case'))s.splice(0,4,+a.slice(4),0,70,-1);
 else if(a.startsWith('step'))s[1]=+a.slice(4);
 else{s[2]=+a.slice(6);s[3]=-1}
 update(root,s,a?'[data-vm="'+a+'"]':null);
});
document.addEventListener('change',e=>{
 if(!e.target.matches('[data-vm-inspect]'))return;
 const root=e.target.closest('.vm-lab'),s=root.dataset.vmState.split(',').map(Number);
 s[3]=+e.target.value;
 update(root,s,'[data-vm-inspect]');
});
function html(){
 return `<article class="card vm-school"><div class="teach-tag">Read the auction · Simulated NQ</div><h3>${title}</h3>
 <p>Imagine a building with a counter on each floor. Every time a contract trades, add one to the counter at that price. At the close, draw a horizontal bar for each floor. A longer bar means more contracts changed hands there. A trade of 12 contracts adds 12, even though it has a buyer and a seller.</p>
 <p>Turn your attention from <b>when</b> to <b>where</b>. The volume bar under a candle answers “how much traded during these minutes?” The profile answers “how much traded in this price band during the whole window?” One candle may contribute to many rows.</p>
 <h4>Mark five references before the open</h4>
 <ol><li><b>PDH and PDL</b> are yesterday’s highest and lowest trades. Even a single small print can set an extreme.</li>
 <li><b>VPOC</b> is the busiest price row. POC means point of control. Here V means measured by executed volume. On a time profile you count time brackets instead, which can put the POC elsewhere.</li>
 <li><b>VAH and VAL</b> are the upper and lower edges of the volume value area. Start at VPOC and expand until a chosen share of activity is included. Value is a statistical region. It gives no probability that price will return there.</li></ol>
 <p>For this exercise use one NQ expiry with a 09:30–16:00 New York cash-session window. Group 32 quarter-point ticks per row. A row labeled 21,496 includes 21,496.00 through 21,503.75. The next starts at 21,504.00. Our examples trade both outermost ticks. On your own chart use actual extreme prints for PDH and PDL.</p>
 ${lab()}
 <h4>Rebuild value by hand</h4>
 <p>Read five consecutive rows from low to high with 100, 180, 360, 220 and 140 contracts. Total 1,000. For 70% you need 700.</p>
 <ol><li>Start with the 360 row. The first choice is between 180 below and 220 above. Add 220 for 580.</li>
 <li>Keep the 180 candidate. Above the expanded area the next row has 140. Add 180 for 760. Stop. The three middle rows span value, from the lower edge of 180 to the upper edge of 220.</li>
 <li>Coverage is 76%. Including the full last row pushed the result over target. Try a 60% target. You still need the 180 row because 580 falls short of 600.</li></ol>
 <p>This explorer follows the Sierra Chart one-row method. For equal neighbors take both. For tied POC rows choose the one closest to the range midpoint, then the lower if still tied. TradingView documents a different stopping and tie rule. When comparing charts, align the feed, expiry, session, timezone, row size, grouping origin, percentage and method.</p>
 <h4>Choose a window that answers your question</h4>
 <dl class="vm-windows">${[
 ['Session','Where did the regular session do business? Reset at the same hour each day. Keep an overnight profile separate to see what changed before the cash open.'],
 ['Fixed range','Which prices traded heavily during a specific move? Freeze both endpoints, for instance 09:30 to 10:00. Record them so the study is repeatable.'],
 ['Anchored','Where has volume formed since a known event? Start at a release time and keep extending the right edge. Avoid choosing the perfect turning point afterward.'],
 ['Visible range','What stands out on this screen? Zooming changes the sample. Record exact endpoints before you use this view for testing.'],
 ['Periodic','How does this week compare with last week? Restart at each calendar boundary with consistent trading hours. Check shortened holiday sessions.'],
 ['Composite','Where did several sessions overlap? Add contracts per matching row across chosen days. Averaging daily POC prices cannot reproduce the combined histogram. Check contract rolls before combining prices.']
 ].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')}</dl>
 <h4>Read the next test live</h4>
 <p><b>1 · Freeze yesterday.</b> Save its five references. Add the overnight high and low, then mark today’s open. Compare the open with both yesterday’s value and yesterday’s full range. An opening above VAH can still be below PDH.</p>
 <p><b>2 · Separate old and new.</b> Start a developing profile. Track today’s running high and low. If price pushes to a new high while the busiest row stays below VAH, the extreme has moved faster than the distribution. Look for activity building higher before describing a shift in value.</p>
 <p><b>3 · Read a return.</b> Suppose the old VAH is 21,519.75. Price breaks to 21,527, then returns to 21,520. The footprint shows 240 sold at the bid and 80 bought at the ask there. Delta is −160. If bids repeatedly replenish, prices stall and the next close is 21,524, buying interest may be absorbing the sales. A close at 21,513 followed by a failed recovery would support a different reading.</p>
 <p><b>4 · Check the map again.</b> High volume nodes are local bulges and low volume nodes are valleys. An old valley can fill in. The DOM shows displayed orders that may cancel. The footprint records executions. Use the tape to check whether a shrinking queue actually traded. A profile alone cannot show which side initiated a trade or guarantee a reaction.</p>
 <details><summary>Practice without hindsight</summary><p>Take a screenshot before the next bar. Write the active reference, latest close, developing VPOC, and evidence that would change your interpretation. Reveal one bar. Count time and volume on each side of the level. At the end, compare your notes with the final profile. Avoid grading a 10:00 observation with the final day’s POC.</p><p>Use tick-level executions where possible. An OHLC candle and its total volume cannot uniquely determine how those contracts were distributed by price. Platforms can estimate from smaller bars. Their up/down colors may reflect bar direction rather than identified aggressors.</p></details>
 <p><small>Shapes are descriptive teaching labels. No shape establishes who traded or what the next price must be.</small></p>
 </article>`;
}
return {title,html,lab,terms,cards,quiz,formulas,refs};
})();
