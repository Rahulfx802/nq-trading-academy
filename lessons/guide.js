// A cue is tied to the currently rendered evidence. Changing the path, bar
// or playback frame regenerates it from revealed data only.
window.Guide=(()=>{
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:4});
 const sign=n=>(n>0?'+':'')+fmt(n);
 const all=(el,s)=>[...el.querySelectorAll(s)];
 const content=e=>e?.textContent.trim();
 const num=e=>Number((content(e)||'0').replaceAll(',',''))||0;
 const mark=name=>'[data-mark="'+name+'"]';
 function cues(root){
   const rp=root.closest('.rp'),{replay:id,step,sub,mode}=rp.dataset;
   const k=+step,p=+root.dataset.path||0,d=REPLAYS[id],track=d[4+p],list=[];
   const q=s=>root.querySelector(s),each=s=>all(root,s);
   const add=(name,targets,text)=>{
     const spots=(typeof targets==='string'?each(targets):[targets].flat()).filter(Boolean);
     if(spots.length)list.push({name,spots,text});
   };
   if(q('.rp-plot')){
     for(const i of +mode===2?[0,1]:[+mode]){
       const [label,values,words]=d[4+i];
       const diff=k?values[k]-values[k-1]:0;
       add(i?'Diamond':'Circle',mark('point-'+i+'-'+k),
        label+' · '+d[3][k]+' = '+fmt(values[k])+'. '+(k?'Change from the previous point is '+sign(diff)+'. ':'')+words[k]);
     }
     if(k)add('Change',each('.rp-plot .rp-new'),'Follow the outlined segment from '+d[3][k-1]+' to '+d[3][k]+'. The vertical scale measures '+d[1]+'. '+(+mode===2?'The gap between the two readings here is '+fmt(Math.abs(d[4][1][k]-d[5][1][k]))+'. Compare the assumptions behind them.':track[2][k]));
     else add('Units','.rp-unit','Read the unit before judging the slope. '+d[2]);
     return list;
   }
   if(q('.mk-plot')){
     const data=MarketReplay.tape(id,p),index=+q('.mk-select input').value;
     const {o,h,l,c,v,label}=data.bars[index],prev=data.bars[index-1];
     const which=data.marks.indexOf(index),row=q('.mk-poc');
     const where=which>=0?track[2][which]:'This is a bar between lesson observations. Its full range is '+fmt(h-l)+'.';
     const rel=id==='m23'&&k?track[1][k]:data.levels.filter(a=>(a[2]||0)<=k).at(-1)?.[0];
     const distance=c-rel;
     add('Candle',mark('wick'),label+' · Open '+fmt(o)+', close '+fmt(c)+'. '+(o===c?'The body is flat. ':c>o?'The body closes higher. ':'The body closes lower. ')+(h===l?'Every print is at one price. ':'The wick spans '+fmt(l)+' to '+fmt(h)+'. ')+where);
     if(Number.isFinite(rel))add('Level',each('[data-mark^=ref]').at(-1),'Compare the selected close at '+fmt(c)+' with the gold reference at '+fmt(rel)+'. It is '+(!distance?'on the level':fmt(Math.abs(distance))+' '+(distance>0?'above':'below'))+'. '+(h>=rel&&l<=rel?'The range reached that level. One touch alone does not establish acceptance.':data.note));
     if(data.vol&&v)add('Volume',mark('amount'),fmt(v)+(data.future?' contracts':' shares')+' traded in the highlighted bar. '+(prev?.v?'The previous bar traded '+fmt(prev.v)+'. That is '+fmt(Math.abs(v-prev.v))+(v<prev.v?' fewer':v>prev.v?' more':' difference')+'. ':'')+'Bar color follows the close versus open. Volume alone cannot identify the aggressive side.');
     if(row){
       const [bid,ask]=all(row,'b').map(num),delta=ask-bid;
       add('Footprint',row,'Read '+content(row.firstElementChild)+' across. '+bid+' sold at the bid and '+ask+' bought at the ask. The busiest row totals '+(bid+ask)+'. Ask minus bid gives '+sign(delta)+'. '+(delta<0?'Sellers initiated more here.':delta>0?'Buyers initiated more here.':'Both sides matched in size.')+' Compare that pressure with the close.');
     }
     return list;
   }
   if(q('.dp-flow')){
     const ladder=q('.dp-ladder'),bid=q('.dp-watch')?.parentElement;
     const cells=each('.dp-facts'),info=cells.at(-1),facts=info?all(info,'strong'):[];
     const close=q('.dp-close'),printRow=close?.parentElement;
     const limit=id==='f-limits',abs=id==='a-absorb',cvd=id==='m26';
     if(ladder){
       const size=num(facts[0]),traded=num(bid.lastElementChild);
       const replaced=size+traded-150;
       const why=!traded?'Start with the 150 visible bids. A seller can trade against them. Watch the traded column as the bid changes.':replaced>0?'Only 150 were waiting at the start. '+traded+' traded here and '+size+' remain, so '+replaced+' must have joined in this no-cancellation example. The display cannot tell you who refilled.':size?'Subtract '+traded+' fills from 150. The remainder is '+size+'. No replacement is needed to explain this snapshot.':'All 150 were matched here. Look at Best bid to find the next available buyer. A later refill is still possible.';
       const best=q('.dp-bid.dp-best');
       add(limit?'Offer':'Queue',bid,'Gold marks '+content(bid.children[1])+'. '+size+' contracts wait to '+(limit?'sell':'buy')+' here. '+traded+' have traded at this price since the start. '+(abs?why:track[2][k]));
       if(abs)add('Best bid',best,'The highest available buying price is '+content(best?.nextElementSibling)+' for '+num(best)+' contracts. '+(best?.parentElement===bid?'The bid still holds here. A trade can occur without moving the best price.':'A seller arriving now must reach a lower buyer. The last trade may still show the old price.'));
       else add(limit?'Still open':id==='s-depth'||id==='f-liquidity'?'Priority':'Fills vs pulls',info,
        id==='s-depth'||id==='f-liquidity'?'The queue ahead has '+num(facts[1])+' left. Your fills show '+content(facts[2])+'. A cancellation behind you changes total depth without improving your priority.':limit?'Your sale still needs a buyer. '+num(facts[2])+' remain open. Count trades reaching your order after earlier sellers.':
        'Start with 200. Subtract '+num(facts[1])+' sold and '+num(facts[2])+' withdrawn to get '+size+' left. Only the sold quantity printed. A removal alone cannot prove intent.');
     }
     if(q('.dp-grid')){
       if(close){
         const [left,right]=content(close).replace('*','').split('×').map(Number);
         const px=content(printRow.firstElementChild);
         add('Footprint',close,'At '+px+' read left to right. '+left+' sold into bids and '+right+' bought at offers. '+right+' − '+left+' = '+sign(right-left)+' net contracts on this row. '+(abs?(+k||+sub?'Compare this price with 20,000. A lower print means sellers reached a lower bid.':'This is the last context bar. Watch for the first new column after Start.'):cvd?'This is one row only. Check CVD for the running total and any unclassified fills.':'Left and right can both grow when the quote changes. Check Delta for the whole bar.'));
         const sums=each('.dp-sum');
         add(cvd?'CVD':'Delta',cvd?sums.slice(-2):sums[1],cvd?track[2][k]:'Sum ask minus bid across all prices in the column. '+(abs?'A negative delta with little downward progress can indicate buyers taking the other side. Check whether the bid refills.':track[2][k]));
       }else add('Reset','.dp-grid .dp-head','At 09:30 the running count resets. No minute has finished. Advance once and read executed sells on the left and buys on the right.');
     }
     if(q('.dp-bars')){
       const stats=all(cells[0],'strong');
       add('Close',mark('wick'),'The newest candle ends at '+content(stats[0])+'. '+(abs?'Compare the close to 20,000. If selling grows while price stays there, inspect the bid for replacement orders.':track[2][k]));
       add('Volume',mark('amount'),'The lower bar counts '+num(stats[1])+' contracts. Delta is '+sign(num(stats[2]))+'. '+(cvd?'Unclassified trades add to volume but contribute nothing to the displayed delta.':'A flat candle can contain heavy trading. Check the footprint to see who initiated it.'));
       if(!stats[1]||!num(stats[1]))add('Reset',cells[0],'Price and volume will appear once the first minute completes. The reset begins at zero.');
     }
     if(q('.dp-tape')){
       const row=q('.dp-tape .dp-line:not(.dp-head)');
       if(row){
         const [time,px,event,size]=[...row.children].map(content);
         add('Latest',row,time+' · '+event+' '+size+' at '+px+'. '+({Add:'New orders increase displayed size without a trade.',Cancel:'A cancellation removes depth without adding volume.',Sell:'This sale consumes a waiting bid and increases volume.',Buy:'This purchase consumes an offer and increases volume.'}[event]||track[2][k]));
       }else add('Start','.dp-wait','This ledger starts empty. After the first update, read from the top for the newest execution or quote change.');
       add('Totals',info,'Sold at bid '+num(facts[0])+' plus bought at ask '+num(facts[1])+' gives '+num(facts[2])+' traded. Ignore quote changes when adding executions.');
     }
     return list;
   }


   if(q('.mp-panel')){
     const tip=content(q('.mp-guide')),heads=each('.mp-top span');
     const bars=each('.mp-svg g');
     const rows=each('.mp-line:not(.mp-head)');
     if(id==='m25'){
       const px=[104,104,106,107][k],y=204-(px-100)*17;
       const letters=each('.mp-svg text').filter(e=>+e.getAttribute('y')===y);
       add('Candle',bars.at(-1),'Read bracket '+('ABCD'[k])+'. '+content(bars.at(-1)?.querySelector('title'))+'. '+track[2][k]);
       add('Letters',letters,'At '+px+' the row reads '+letters.slice(1).map(content).join(' ')+'. Count one visit per letter, regardless of how many times it traded in that bracket. '+tip);
       add('First hour',k?each('.mp-svg line[stroke-dasharray="4 3"]'):heads.at(-1),k?'Use A and B together. Their high is 105 and low is 100. Look for later letters printing outside these dashed lines.':'A alone cannot set the full first-hour range. Wait for B.');
     }else if(id==='a-avwap'){
       const dots=each('.mp-svg circle');
       add('Price',dots.at(-2)||each('.mp-active')[1],'Read the latest print first. '+track[2][k]);
       add('Size',each('.mp-svg rect').at(-1)||each('.mp-active')[2],tip);
       add('Average',dots.at(-1)||each('.mp-active').at(-1),'The weighted price is '+fmt(track[1][k])+'. The new trade pulls it toward the print by the fraction of total volume that just traded.');
     }else if(id==='a-amt'){
       if(bars.length)add('Close',bars.at(-1),k%2?'This five-minute bar is complete. '+track[2][k]:'This five-minute candle is still open. Its last price can change. '+track[2][k]);
       add('Above 100',rows.length?rows.filter(r=>num(r.firstElementChild)>100):each('.mp-svg rect[fill="#44d9be"]').filter(e=>!e.closest('g')),'Only trades strictly above 100 count in the numerator. '+content(heads[0])+'. Divide those counts to get '+fmt(track[1][k])+'%.');
       add('Boundary',rows.length?q('.mp-lead'):q('.mp-svg line[stroke-dasharray="4 3"]'),'Include trades right on 100 in total volume. Exclude them from the amount above 100. Compare that share with the completed closes.');
     }else if(rows.length){
       const lead=q('.mp-lead'),cells=[...lead.children];
       add(id==='a-nodes'?'Center':'Leader',lead,'At '+content(cells[0])+' the cumulative total is '+content(cells[2])+'. '+track[2][k]);
       add('New volume',rows.filter(r=>num(r.lastElementChild)>0).map(r=>r.lastElementChild),'Read just the new contracts in the rightmost column. Add to each previous total before ranking rows. '+tip);
     }else{
       const col=each('.mp-grid span').filter((_,i)=>i%5===k+1);
       add('Column',col,'Read down this column. The bottom cell is total volume across all rows. '+track[2][k]);
       add('Peak',col.filter(el=>el.classList.contains('mp-poc')),'The outlined count is the largest cumulative volume at this checkpoint. Two outlines mean a tie. Compare with earlier columns to see migration.');
     }
     add('Check',heads,track[2][k]);
     return list;
   }
   if(q('.mk-quote')){
     add('Left',q('.mk-quote>div'),id==='m19'?'Read the highest bid. This is where a small immediate sale could execute while that size remains available.':id==='s-tick'?'Count stocks whose last price change was up. An uptick can still occur below yesterday’s close.':'Count all shares eligible to buy at the reference price.');
     add('Right',q('.mk-quote>div:last-child'),id==='m19'?'Now read the offer. Compare how far it moved relative to the bid before interpreting a higher option quote.':id==='s-tick'?'Count the downticks on this snapshot alone. Subtract them from the upticks.':'Only sellers who accept the reference price can match these buyers.');
     add('Result','.mk-guide',track[2][k]);
   }
   return list;
 }
 function paint(root,requested,keep){
   const rp=root.closest('.rp'),list=cues(root);
   let block=root.querySelector('.read-box');
   if(!block){
     block=document.createElement('section');block.className='read-box';
     const before=root.querySelector('.mk-path,.rp-unit');
     before.after(block);
   }
   const index=Math.max(0,Math.min(list.length-1,requested??(keep?+block.dataset.idx||0:0)));
   block.dataset.idx=index;
   all(root,'.read-local').forEach(e=>e.remove());
   all(root,'.read-hit').forEach(n=>n.classList.remove('read-hit'));
   block.hidden=rp.dataset.guide==='off'||!list.length;
   if(block.hidden)return;
   const cue=list[index];
   cue.spots.forEach(n=>n.classList.add('read-hit'));
   const nav=list.map(({name},i)=>`<button type="button" aria-pressed="${index===i}" data-cue="${i}">${i+1} · ${name}</button>`).join('');
   const old=block.querySelector('.read-choices');
   if(!old||old.innerHTML!==nav)block.innerHTML='<div class="read-choices">'+nav+'</div><div class="read-explain"></div><button type="button" data-read-forward></button>';
   block.querySelector('[data-read-forward]').textContent=index+1<list.length?'Next cue →':+rp.dataset.step===3?'Review from start ↺':+rp.dataset.step===2?'Reveal ending →':'Next checkpoint →';
   block.querySelector('.read-explain').textContent=cue.text;
   const narrow=cue.spots[0].closest('.dp-split > div');
   if(narrow){
     const caption=document.createElement('div');caption.className='read-local';
     caption.textContent=cue.text;narrow.append(caption);
   }
 }
 function refresh(el,keep=false){
   all(el,'.mk-chart,.rp-viz:has(.rp-plot)').forEach(root=>paint(root,undefined,keep));
   el.dataset.guided='1';
 }
 let scheduled=false;
 function schedule(){
   if(scheduled)return;
   scheduled=true;
   queueMicrotask(()=>{scheduled=false;all(document,'.rp[data-replay]:not([data-guided])').forEach(el=>refresh(el))});
 }
 document.addEventListener('click',e=>{
   const btn=e.target.closest('[data-cue],[data-read-toggle],[data-read-forward]');if(!btn)return;
   const el=btn.closest('.rp');
   if(btn.hasAttribute('data-read-forward')){
     const box=btn.closest('.read-box');
     const next=box.querySelector('[data-cue][aria-pressed=true]')?.nextElementSibling;
     if(next){next.click();return}
     const path=btn.closest('.mk-chart')?.dataset.path;
     el.querySelector(+el.dataset.step===3?'[data-rp="start"]':'[data-rp="next"]').click();
     const target=el.querySelector(path?'[data-path="'+path+'"] .read-box':'.read-box');
     target?.scrollIntoView({block:'start',behavior:'instant'});
     target?.querySelector('[data-read-forward]')?.focus({preventScroll:true});
     return;
   }
   if(btn.hasAttribute('data-read-toggle')){
     const show=el.dataset.guide==='off';
     el.dataset.guide=show?'on':'off';
     btn.setAttribute('aria-pressed',show);btn.textContent='Guided reading · '+(show?'On':'Off');
     refresh(el,true);return;
   }
   const root=btn.closest('.mk-chart,.rp-viz'),i=+btn.dataset.cue;
   paint(root,i,true);
   root.querySelector('[data-cue="'+i+'"]').focus({preventScroll:true});
   const target=root.querySelector('.read-hit');
   if(target){
     const rect=target.getBoundingClientRect();
     if(rect.bottom>innerHeight-66||rect.top<65)target.scrollIntoView({block:'center',behavior:'instant'});
   }
 });
 return {schedule,refresh};
})();
