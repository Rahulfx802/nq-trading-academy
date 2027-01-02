// Simulated tape. Each stop has an explicit price and time. The bars between
// stops and the distribution of executions are repeatable teaching assumptions.
window.MarketReplay=(()=>{
const up='#3ad6b3',down='#ff7486',amber='#ffcb73',muted='#a4b8cf';
const same=v=>[v,v],start=[[20000,'Entry']],stock=[[100,'Start']];
const price=n=>n.toFixed(2),num=n=>n.toLocaleString('en-US');
const ids='m0 a-overnight f-sessions m27 p-execution p-scaling p-biases m29 e-reaction f-family f-products p-excursion s-accum s-confirm s-breadth m20 m22 m23 m13'.split(' ');
const specials={m19:'Option quotes','s-auctions':'Auction book','s-tick':'Tick monitor'};
function settings(id,b){
 const d=REPLAYS[id],add=n=>d[4+b][1].map(v=>v+n);
 // instrument, first observation ET (minutes), bar seconds, intervals, closes, levels, range, normal volume
 switch(id){
 case 'm0':return ['MNQ',605,5,[4,4,4],[20000,20001,19999.5,20003],start,1,62,'One tape, two positions. Read the last price against the gold entry line.'];
 case 'a-overnight':return ['NQ',570,60,[5,5,5],add(0),[[20040,'Overnight high'],[20000,'Settlement']],4,850,'Watch the retest of the overnight high after the cash open. Compare the volume on each side.'];
 case 'f-sessions':return ['NQ',575,60,[5,5,5],[20015,20030,20045,20055],[[20020,'Opening high'],[20050,'Overnight high']],4,950,'The first five minutes establish the opening high. Both panels use the same trades.'];
 case 'm27':return ['NQ',575,300,[1,1,1],add(20000),[[20000,'Opening high']],3,1800,'Count only 5m closes above the line through 09:45. Ignore wicks.'];
 case 'p-execution':return ['MNQ',680,5,[3,4,4],b?[20000,20001,19999,19997]:[20000,20001,20003,20005],[[20000,'Decision'],[20001,'2 filled',1]],1,45,'Value the missed contracts at the new quote. The cost of the filled pair stays fixed.'];
 case 'p-scaling':return ['MNQ',588,60,[5,5,5],b?[20000,20010,20000,19990]:[20000,20010,20015,20020],[[20000,'Entry'],[20010,'Sell 1',1]],3.5,1700,'After the first sale only one contract is exposed to the remaining move.'];
 case 'p-biases':return ['NQ',637,10,[3,3,3],[20000,19998,19996,19991],[[20000,'Entry'],[19996,'Exit rule']],1.25,94,'Apply the rule at the numbered observations. The market can keep trading after the position closes.'];
 case 'm29':return ['NQ',509,60,[6,60,25],add(20000),[[20000,'Before CPI']],5,210,'The fictional release hits at 08:30 ET. Look for a second volume burst at the 09:30 cash open.'];
 case 'e-reaction':return ['NQ midpoint',509,60,[2,4,10],add(20000),[[20000,'Before CPI']],6,0,'These bars track midpoint quotes. Changes in quotes alone cannot reveal traded volume.'];
 case 'f-family':return b?['MES',600,300,[4,4,4],[5000,5005,4990,5025],[[5000,'Entry']],2.75,3100,'MES uses a different price scale. Each point is $5 per contract.']:['MNQ',600,300,[4,4,4],[20000,20020,19960,20100],start,11,4600,'Compare the percentage move with MES. Each MNQ point is $2 per contract.'];
 case 'f-products':return ['ETF',610,300,[3,4,3],b?[102,100,101,102]:[100,100,101,102],[[100,'Initial basket']],.32,7400,'Compare the first purchase with the underlying basket value.'];
 case 'p-excursion':return ['Stock',600,60,[5,5,5],add(100),[[98,'Stop'],[103,'Target'],[100,'Entry']],.48,18400,'The next fifteen 1m bars show which exit traded first. A single 15m candle hides that sequence.'];
 case 's-accum':return ['Stock',0,0,[1,1,1],b?[100,105,90,97.5]:[100,105,110,102.5],[[100,'Midpoint']],2,100,'The range is exaggerated for arithmetic. Each completed bar trades the same 100 shares.'];
 case 's-confirm':return ['NQ',595,60,[5,5,10],b?[19992,20002,20003,20001]:[19992,20002,20011,20018],[[20000,'Prior high']],2.5,780,'Compare futures volume on the break with the percent of stocks participating below.'];
 case 's-breadth':return ['Index',0,0,[1,1,1],[20000,20068,20124,20155],[[20000,'Start']],50,0,'An index has no direct traded volume. Compare the rising daily closes with the number of advancing stocks.'];
 case 'm20':return ['Stock',600,300,[3,4,4],[100,102,103,100],stock,.36,45000,'The hedge is a model target. The volume bars count all simulated trades in the underlying shares.'];
 case 'm22':return ['Stock',610,300,[4,4,4],[100,101,102,103],stock,.4,22400,'The stock path is identical. Switch to the lesson metric to see how volatility changes the option delta.'];
 case 'm23':return ['NQ',600,900,[8,8,8],b?[20045,20095,20070,20125]:[20045,20075,20020,20045],[[d[4+b][1][0],'Initial map']],14,8100,'The moving reference equals the strike plus the basis. Subtract the basis from the last trade to recover the simulated cash index.'];
 case 'm13':return ['US 2Y yield %',835,300,[2,6,5],add(0),[[4,'Pre-Fed']],.016,0,'Yield quotes around a 14:00 statement. Each 0.01 percentage point change equals one basis point.'];
 }
}
const external=id=>[window.DepthReplay,window.ProfileReplay].find(m=>m?.ids.includes(id));
function views(id){
 if(ids.includes(id)){
   const [symbol,,,,,,,v]=settings(id,0);
   return [['bars',v?'Candles + volume':'Candles'],...(['NQ','MNQ'].includes(symbol)?[['flow','Footprint']]:[])];
 }
 return specials[id]?[['quotes',specials[id]]]:external(id)?.views(id)||[];
}
const cache=new Map();
function tape(id,path){
 const key=id+path;
 if(cache.has(key))return cache.get(key);
 const [symbol,time,sec,gaps,closes,levels,range,vol,note]=settings(id,path);
 const future=/^(MNQ|MES|NQ)/.test(symbol),tick=future?.25:.01,round=x=>+(Math.round(x/tick)*tick).toFixed(2);
 let seed=[...id].reduce((a,x)=>a*31+x.charCodeAt(0),32)>>>0;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const bars=[],marks=[];
 function bar(k,c,mark=-1,boost=1){
   let o=bars.at(-1)?.c??round(c-range*.8);
   let h=round(Math.max(o,c)+random()*range*.9),l=round(Math.min(o,c)-random()*range*.85);
   const t=time*60+k*sec;
   if(id==='s-accum'){h=k?110:100;l=k?90:100;if(!k)o=100}
   if(id==='p-excursion'&&k>0){
     l=Math.max(l,k<5?98.01:98);h=Math.min(h,k<5?102.99:103);
   }
   if(id==='f-sessions'&&k<=0)h=k===-2?20020:Math.min(h,20020);
   if(id==='m27'&&k===0)h=20000;
   if(id==='s-confirm'&&k<5)h=Math.min(h,19999.75);
   if(id==='a-overnight'&&k<=0){h=k?Math.min(h,20040):20045;if(!k)l=o}
   const v=id==='s-accum'?(k?100:0):Math.round(vol*boost*(.66+random()*.62)*(1+Math.min(1.6,Math.abs(c-o)/range*.22)));
   const label=sec?new Date(t*1000).toISOString().slice(11,sec<60?19:16):k?'Bar '+k:'Start';
   if(mark>=0)marks.push(bars.length);
   bars.push({label,o,h,l,c,v,mark,seed});
 }
 const lead=[-2.2,-1,-1.65,-.25,.6,-.1,1.45,.45,-.46];
 if(sec)lead.forEach((offset,i)=>{
   let x=round(closes[0]+offset*range);
   if(id==='f-sessions')x=Math.min(20019,x);
   if(id==='a-overnight')x=i===8?20040:Math.min(20039.75,round(20036+offset*2));
   bar(i-9,x,-1,id==='a-overnight'?.22:1);
 });
 bar(0,closes[0],0,id==='a-overnight'?.45:1);
 let k=0;
 for(let j=0;j<3;j++){
   const n=gaps[j];let prev=closes[j];
   for(let i=1;i<=n;i++){
     k++;
     const news=id==='m29'||id==='e-reaction';
     let next=prev+(closes[j+1]-prev)/(n-i+1)+(random()-.48)*2.8*range;
     if(news&&!j&&i<n)next=[19952,19965,19950,19943,19948][i-1];
     if(id==='s-confirm'&&k<5)next=Math.min(next,19999.5);
     if(id==='p-excursion')next=Math.min(102.95,Math.max(98.05,next));
     prev=i===n?closes[j+1]:round(next);
     bar(k,prev,i===n?j+1:-1,news?(k===1?8:k===61?10:k>61?4:k<=6?2:1):1);
   }
 }
 const data={bars,marks,levels,symbol,sec,vol,note,tick,future};
 cache.set(key,data);return data;
}
// Allocate simulated executions, with every contract counted exactly once.
function rows(bar){
 const {o,h,l,c,v}=bar;
 let seed=bar.seed;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const n=1+Math.round((h-l)*4),width=Math.ceil(n/10);
 const weights=Array.from({length:n},(_,i)=>(.26+rand())*(1+Math.sin(i*Math.PI/n)));
 let left=v,total=weights.reduce((a,b)=>a+b,0),out=[];
 weights.forEach((w,i)=>{
   const count=i===n-1?left:Math.min(left-(v>=n?n-i-1:0),Math.max(v>=n?1:0,Math.round(left*w/total)));
   left-=count;total-=w;
   const buy=Math.round(count*(.32+.36*rand()+.19*(c-o)/Math.max(.25,h-l)));
   if(i%width===0)out.push({low:l+i/4,bid:0,ask:0});
   const r=out.at(-1);r.high=l+i/4;r.bid+=count-buy;r.ask+=buy;
 });
 return out.reverse();
}
function flow(bar){
 const r=rows(bar),max=Math.max(...r.map(x=>x.bid+x.ask));
 const delta=r.reduce((a,b)=>a+b.ask-b.bid,0);
 return '<div class="mk-ladder"><div><span>Price</span><span>Bid × Ask</span><span>Delta</span></div>'+r.map(({low,high,bid,ask})=>{
   const v=bid+ask,d=ask-bid,col=d>=0?up:down;
   return `<div class="${v===max?'mk-poc':''}" style="background:linear-gradient(to right,${col}25 ${100*v/max}%, transparent 0)"><span>${price(low)}${high===low?'':'–'+price(high)}</span><span><b style="color:${down}">${bid}</b> × <b style="color:${up}">${ask}</b></span><span style="color:${col}">${d>0?'+':''}${d}</span></div>`;
 }).join('')+'</div><div class="mk-guide">Vol '+num(bar.v)+' · Δ '+(delta>0?'+':'')+delta+' · Gold outlines the highest volume. Left counts sales into bids, right counts buys at offers. This split is simulated.</div>';
}
function plot(id,p,t,step,chosen,detail,until){
 const {bars,levels,marks,sec,symbol,vol,note,tick,future}=t;
 const end=until??marks[step],now=bars.slice(0,end+1),last=now.at(-1),bar=bars[chosen];
 const compare=id==='f-family'?now:now.concat(tape(id,1-p).bars.slice(0,end+1));
 const refs=levels.filter(r=>(r[2]||0)<=step);
 if(id==='m23'&&step)refs.push([REPLAYS[id][4+p][1][step],'Current map']);
 const min=Math.min(...compare.map(v=>v.l),...refs.map(r=>r[0])),max=Math.max(...compare.map(v=>v.h),...refs.map(r=>r[0]));
 const pitch=355/Math.max(5,now.length),w=Math.min(23,pitch*.65),x=i=>7+pitch*(i+.5);
 const height=vol?163:221,y=n=>30+height*(max-n)/Math.max(tick,max-min);
 const maxvol=Math.max(1,...compare.map(v=>v.v));
 const tags=(x,y,s,color=muted,align='start')=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}">${s}</text>`;
 const line=(a,b,c,d,col,dash='')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${col}" stroke-dasharray="${dash||'none'}"/>`;
 const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
 const hue=b=>b.o===b.c?amber:b.o<b.c?up:down;
 let svg='';
 const unit=Math.max(1,Math.ceil((max-min)/(5*tick)))*tick;
 for(let n=max;n>=min-.00001;n-=unit){
   svg+=line(0,y(n),363,y(n),'#203044');
   if(Math.abs(y(n)-y(last.c))>17)svg+=tags(437,y(n)+4,price(n),muted,'end');
 }
 const stride=Math.max(1,Math.ceil(now.length/(sec<60?4:5)));
 now.forEach((b,i)=>{
   const xx=x(i),col=hue(b);
   if(id==='m29'&&step>0?(i===10||i===70||i===40||i===100):i%stride===0){
     svg+=line(xx,19,xx,260,id==='m29'&&(i===10||i===70)?'#446888':'#1b2b40');
     svg+=tags(Math.max(33,Math.min(337,xx)),279,b.label,muted,'middle');
   }
   if(b.mark>=0){
     svg+=line(xx,17,xx,260,'#465974','3 4');
     if(b.mark===step||end-i>18/pitch)svg+=tags(xx,13,b.mark+1,amber,'middle');
   }
   if(i===chosen){
     svg+=rect(xx-pitch*.43,18,pitch*.86,242,'#a0caff15');
     const focus=(name,y,h)=>'<rect class="read-ring" data-mark="'+name+'" x="'+(xx-w/2-3)+'" y="'+y+'" width="'+(w+6)+'" height="'+h+'" rx="2"/>';
     svg+=focus('wick',y(b.h)-5,y(b.l)-y(b.h)+10)+focus('amount',255-45*b.v/maxvol,9+45*b.v/maxvol);
   }
   svg+=line(xx,y(b.h),xx,y(b.l),col)+rect(xx-w/2,y(Math.max(b.o,b.c))-.65,w,Math.max(1.6,Math.abs(y(b.o)-y(b.c))+1),col);
   if(vol)svg+=rect(xx-w/2,259-45*b.v/maxvol,w,45*b.v/maxvol,col+'bb');
 });
 if(vol)svg+=line(0,208,363,208,'#36485d')+tags(436,222,'VOL',muted,'end')+tags(436,242,num(last.v),'#d4e6f6','end');
 refs.forEach(([n],i)=>{svg+=line(0,y(n),363,y(n),amber,'6 4')+'<rect class="read-ring" data-mark="ref'+i+'" x="1" y="'+(y(n)-4)+'" width="361" height="8" rx="3"/>'});
 svg+=line(0,y(last.c),365,y(last.c),hue(last),'2 3')+rect(365,y(last.c)-10,75,20,hue(last))+tags(436,y(last.c)+4,price(last.c),'#091420','end');
 const title=symbol+' · '+(sec?((sec>=60?sec/60+'m':sec+'s')+' · ET · bar end'):'per bar');
 const stats=[['',bar.label],['O',bar.o],['H',bar.h],['L',bar.l],['C',bar.c],...(vol?[[future?'Vol':'Shares',num(bar.v)]]:[])];
 return `<div class="mk-screen"><div class="mk-title">${title}</div><div class="mk-ohlc">${stats.map(([a,b])=>'<span>'+a+' <b>'+(typeof b==='number'?price(b):b)+'</b></span>').join('')}</div>
 <svg class="mk-plot" viewBox="0 0 440 288" role="img" aria-label="${title} · last ${price(last.c)}" data-n="${now.length}">${svg}</svg>
 <div class="mk-levels">${refs.map(([n,label])=>'━ '+label+' '+price(n)).join(' &nbsp; ')}</div>
 <label class="mk-select">Inspect bar <input aria-label="Inspect revealed bars" type="range" min="0" max="${end}" value="${chosen}" ${!end?'disabled':''}><span>${chosen+1} / ${end+1}</span></label>
 <div class="mk-detail">${detail?flow(bar):'<div class="mk-guide">'+note+'</div>'}</div></div>`;
}
function quotes(id,d,k,p){
 const v=d[4+p][1][k],ask=2.1+.1*k,buy=k>=2?1100:1000;
 const [title,labels,a,b,summary]=id==='m19'?['PUT · USD / share',['Bid','Ask'],2*v-ask,ask,'Mid $'+price(v)+' · Spread $'+price(2*(ask-v))]:id==='s-auctions'?['Auction · $50 reference',['Eligible buys','Eligible sells'],buy,buy-v,'Paired '+num(Math.min(buy,buy-v))+' shares']:['100 stocks · last move',['Uptick','Downtick'],50+v/2,50-v/2,'Net ticks '+(v>0?'+':'')+v];
 return `<div class="mk-screen"><div class="mk-title">${title}</div><div class="mk-quote">${[a,b].map((n,i)=>'<div style="color:'+(i?down:up)+'">'+labels[i]+'<br><b>'+(id==='m19'?price(n):num(n))+'</b></div>').join('')}</div><div class="mk-strip" style="background:linear-gradient(to right,${up} ${100*a/(a+b)}%,${down} 0)"></div><div class="mk-guide">${summary}</div></div>`;
}
function render(id,d,k,mode,view){
 const options=views(id);if(!options.length)return '';
 const pick=view||options[0][0];
 const tabs=[...options,['metric','Lesson metric']].map(([key,name])=>`<button class="btn" type="button" data-rp="view-${key}" aria-pressed="${key===pick}">${name}</button>`).join('');
 let panels='';
 if(pick!=='metric'){
   for(const p of mode===2?[0,1]:[mode]){
     const t=ids.includes(id)?tape(id,p):null;
     const html=t?plot(id,p,t,k,t.marks[k],pick==='flow'):specials[id]?quotes(id,d,k,p):external(id).draw(id,d,k,p,pick);
     panels+=`<div class="mk-chart" data-path="${p}"><div class="mk-path">${p?'◆':'●'} ${d[4+p][0]} <span>SIM</span></div>${html}</div>`;
   }
 }
 return `<div class="mk-tabs" role="group" aria-label="Display">${tabs}</div>`+(panels?'<div class="mk-grid">'+panels+'</div>':'');
}
function inspect(el,index){
 const chart=el.closest('.mk-chart'),rp=el.closest('.rp'),id=rp.dataset.replay,path=+chart.dataset.path,step=+rp.dataset.step;
 const data=tape(id,path),end=+chart.querySelector('input').max,idx=Math.min(end,Math.max(0,index));
 const tmp=document.createElement('div');tmp.innerHTML=plot(id,path,data,step,idx,rp.dataset.view==='flow',end);
 for(const sel of ['.mk-plot','.mk-ohlc','.mk-detail','.mk-select span'])chart.querySelector(sel).innerHTML=tmp.querySelector(sel).innerHTML;
 chart.querySelector('input').value=idx;
 Guide.refresh(chart.closest('.rp'),true);
}
document.addEventListener('input',e=>{if(e.target.matches('.mk-select input'))inspect(e.target,+e.target.value)});
function pointer(e){
 const svg=e.target.closest?.('.mk-plot');if(!svg||svg.closest('.rp').querySelector('[data-rp="play"]').textContent.includes('Pause'))return;
 const box=svg.getBoundingClientRect();
 const i=Math.floor(((e.clientX-box.left)*440/box.width-7)*Math.max(5,+svg.dataset.n)/355);
 if(i>=0&&i<+svg.dataset.n&&i!==+svg.closest('.mk-chart').querySelector('input').value)inspect(svg,i);
}
document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pointer(e)});
document.addEventListener('click',pointer);
function substeps(el){
 const {replay:id,step,view}=el.dataset;
 if(view==='metric'||+step===3)return 1;
 if(id==='a-absorb')return 7;
 if(!ids.includes(id))return 1;
 const {marks}=tape(id,0);
 return marks[+step+1]-marks[+step];
}
function advance(el,n){
 const {replay:id,step,view}=el.dataset;
 for(const chart of el.querySelectorAll('.mk-chart')){
   const p=+chart.dataset.path;
   if(id==='a-absorb'){
     chart.querySelector('.dp-flow').outerHTML=DepthReplay.draw(id,REPLAYS[id],+step,p,view,n);
   }else{
     const data=tape(id,p),i=data.marks[+step]+n;
     chart.querySelector('.mk-screen').outerHTML=plot(id,p,data,+step,i,view==='flow',i);
   }
 }
}
return {views,render,tape,rows,ids,advance,substeps};
})();

