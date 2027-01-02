// A signed execution is positive at the ask, negative at the bid.
// Depth changes are separate events. A withdrawal can never increase volume.
window.DepthReplay=(()=>{
  const ids=['a-absorb','a-dom','a-footprint','m26','s-depth','s-manipulation','f-liquidity','f-limits'];
  const views=id=>{
    const dom=['dom','DOM'],tape=['tape','Event tape'],fp=['footprint','Footprint'],bars=['candles','Candles + volume'];
    if(id==='a-absorb')return [['screen','Trading screen'],dom,fp,bars,tape];
    if(id==='m26')return [fp,bars];
    if(id==='a-footprint')return [fp,tape,bars];
    return [dom,tape];
  };
  const price=(s,k)=> (s.base+k/4).toFixed(2);
  const signed=n=>n>0?'+'+n:String(n);
  const sum=a=>a.reduce((v,b)=>v+b,0);
  const tone=v=>v>0?'dp-up':v<0?'dp-down':'';
  const steps=(a,b)=>Array.from({length:a-b+1},(_,i)=>a-i);
  // Quotes and prints share a 0.25 point grid. All event sizes are contracts.
  function snapshot(id,t,b,sub=0){
    const limit=id==='f-limits',abs=id==='a-absorb',cell=id==='a-footprint',cvd=id==='m26';
    const base=id==='a-dom'?100:20000;
    const s={id,t,b,base,limit,abs,cell,cvd,events:[],bid:{},ask:{},title:base===100?'Indexed · 100.00':limit?'Limit · 20000.00':'NQ · 0.25 tick'};
    if(cvd)return s;
    const initial=abs?150:id==='s-depth'?95:id==='f-liquidity'?16:limit?(b?5:2):200;
    if(!limit)s.bid={0:initial,'-1':abs?150:36,'-2':abs?50:57,'-3':abs?118:49,'-4':62,'-5':28};
    s.ask={1:24,2:43,3:58,4:37,5:63,6:85,7:44,8:51};
    if(limit)s.ask[0]=initial;
    const changes={
      'a-absorb':b?[[],[[-150]], [[-150,-1]], [[-50,-2],[-100,-3]]]:
        [[],[[-150],[150,0,'Add']], [[-150],[150,0,'Add']], [[-150],[150,0,'Add']]],
      'a-dom':b?[[],[[-10]],[[-145,0,'Cancel']],[[-5],[-20,0,'Cancel']]]:[[],[[-70]],[[-60]],[[-50]]],
      'a-footprint':[[[-20]],[[-30]],b?[[-50]]:[[90]],b?[[-50],[50]]:[[60]]],
      's-depth':[[],[[-20]],[[-25,0,'Cancel']],[[-12]]],
      's-manipulation':b?[[],[[-10]],[[-170,0,'Cancel']],[[-20,0,'Cancel']]]:[[],[[-50]],[[-110]],[[-40,0,'Cancel']]],
      'f-liquidity':[[],b?[[-3,0,'Cancel'],[-2]]:[[-2]],[[-2]],[[-2]]],
      'f-limits':b?[[],[[1]],[[-1,0,'Cancel']],[]]:[[],[[1]],[[5,0,'Add']],[[1]]]
    }[id];
    // Split each five-second wave into uneven lots. On the third sweep the
    // first 50 use up the bid one tick above the next 100.
    if(abs){
      const bursts=[[9,23,18,35,26,39],[17,8,25,16,48,36],[11,32,7,35,24,41]];
      for(let i=1;i<=3;i++){
        const parts=bursts[i-1].map((size,j)=>[-size,b?(i===3&&j>=3?-3:1-i):0]);
        if(!b)parts.push([150,0,'Add']);
        changes[i]=parts;
      }
      if(sub){
        changes[t+1]=changes[t+1].slice(0,sub);
        s.t=t+1;
        s.sub=sub;
      }
    }
    changes.slice(0,t+1+(sub?1:0)).forEach((batch,i)=>batch.forEach(([qty,k=0,type])=>{
      const side=limit?'ask':'bid',trade=!type;
      if(!cell)s[side][k]+=trade?-Math.abs(qty):qty;
      s.events.push({i,k,type:type||(qty<0?'Sell':'Buy'),qty,trade});
    }));
    const prints=s.events.filter(e=>e.trade);
    s.volume=sum(prints.map(e=>Math.abs(e.qty)));
    s.last=prints.at(-1)?.k??(abs?0:null);
    s.top=limit?s.ask[0]:s.bid[0];
    s.net=s.top-initial;
    s.initial=initial;
    s.flag=id==='s-depth'?['Ahead',[[50,30,5,0],[50,30,30,18]][b][t],'Filled',!b&&t===3?'5 / 5':'0 / 5']:
      id==='f-liquidity'?['Ahead',[[4,2,0,0],[4,0,0,0]][b][t],'Filled',[[0,0,0,2],[0,1,3,3]][b][t]+' / 3']:
      limit?['Ahead',b&&!t?1:0,'Open',b?2:[2,1,1,0][t]]:
      abs?['Last',price(s,s.last),'At bid',s.volume]:
      ['Sold',s.volume,'Pulled',sum(s.events.filter(e=>e.type==='Cancel').map(e=>-e.qty))];
    return s;
  }
  const facts=arr=>'<div class="dp-facts">'+arr.map(([key,v])=>`<div><span>${key}</span><strong>${v}</strong></div>`).join('')+'</div>';
  const note=text=>`<div class="dp-tip">${text}</div>`;
  const line=(cells,style='')=>`<div class="dp-line ${style}">${cells.join('')}</div>`;
  const box=(v,c='')=>`<div class="${c}">${v}</div>`;
  function ladder(s){
    const {bid,ask,limit,flag,initial,top,net,volume}=s;
    const best=limit?null:Math.max(...Object.keys(bid).map(Number).filter(k=>bid[k]));
    const side=limit?'Ask':'Bid';
    const fill=(v,dir,highlight)=>`<div class="dp-size dp-${dir}${highlight?' dp-best':''}" style="--dp-w:${(v||0)*100/Math.max(...Object.values(bid),...Object.values(ask))}%">${v||''}</div>`;
    const rows=steps(limit?8:3,limit?0:-5).map(k=>{
      const n=sum(s.events.filter(e=>e.trade&&e.k===k).map(e=>Math.abs(e.qty)));
      return line([fill(bid[k],'bid',best===k),box(price(s,k),k===0?'dp-watch':''),fill(ask[k],'ask',k===(limit?0:1)),box(n||'·',n?(limit?'dp-up':'dp-down'):'dp-dim')]);
    });
    const meta=limit?'No bids':`Bid ${price(s,best)}`;
    return facts([[side+' size',top],[flag[0],flag[1]],[flag[2],flag[3]]])+
      '<div class="dp-ladder">'+line(['Bid','Price','Ask','Traded'].map(v=>box(v)),'dp-head')+rows.join('')+'</div>'+
      note(`<b>${meta}</b> · Ask ${price(s,limit?0:1)}<br>Gold marks the tracked ${side.toLowerCase()}. Its size went from ${initial} to ${top} (${signed(net)}). Traded counts only fills since the start.`)+
      (s.id==='s-depth'||s.id==='f-liquidity'?note('Ahead comes from this simulated queue. Total depth alone cannot tell you your position.'):'');
  }
  function tape(s){
    const {events,volume}=s;
    const rows=events.slice().reverse().map(e=>line([
      box(s.abs?'+'+((e.i-1)*5+[.6,1.3,2,2.8,3.6,4.5,5][events.filter(x=>x.i===e.i).indexOf(e)]).toFixed(1)+'s':'#'+(e.i+1),'dp-dim'),box(price(s,e.k)),box(e.type,e.trade?tone(e.qty):'dp-watch'),box(Math.abs(e.qty)),box(e.trade?Math.abs(e.qty):'—')]));
    const sold=-sum(events.filter(e=>e.trade&&e.qty<0).map(e=>e.qty));
    return facts([['At bid',sold],['At ask',volume-sold],['Volume',volume]])+
      '<div class="dp-tape">'+line(['Step','Price','Event','Size','Vol'].map(v=>box(v)),'dp-head')+
      (rows.join('')||'<div class="dp-wait">Waiting for the first update</div>')+'</div>'+
      note('Newest first · Each row groups activity at one price. Sell hits a bid. Buy lifts an offer. Only those trades add volume.')+
      (s.cell?'':note('This combines trades with quote updates. Adds and cancellations would be absent from a trades-only feed.'));
  }
  // Each print group is [ticks relative to 20000, bid volume, ask volume, unclassified].
  // The 09:32 sample has 140 bid and 50 ask. The second feed loses 60 classifications.
  function bar(time,prints){
    const ticks=prints.map(p=>p[0]),slots={};
    for(const [k,b,a,u=0] of prints){
      const r=slots[k]??=[0,0,0];r[0]+=b;r[1]+=a;r[2]+=u;
    }
    const totals=Object.values(slots).reduce((a,p)=>a.map((x,i)=>x+p[i]),[0,0,0]);
    return {time,slots,o:ticks[0],c:ticks.at(-1),h:Math.max(...ticks),l:Math.min(...ticks),
      vol:sum(totals),delta:totals[1]-totals[0],unknown:totals[2]};
  }
  function bars(s){
    const {cvd,cell,t,b,events}=s;
    if(cvd){
      const u=b?60:0;
      return [bar('09:31',[[0,25,14],[-1,10,0],[1,21,31],[2,20,43],[3,0,30],[2,24,42]]),
        bar('09:32',[[2,5,13],[3,0,10],[1,14,12],[0,66-u,10,u],[-1,29,5],[-2,26,0]]),
        bar('09:33',[[-2,11,25],[-3,13,0],[-1,24,19],[0,12,42],[1,0,14]])].slice(0,t);
    }
    const prior=[bar('−5s',[[3,14,8],[4,0,12],[2,21,3],[1,3,0]]),bar('Start',[[1,15,6],[2,0,11],[1,14,4],[0,22,0]])];
    const print=e=>[e.k,Math.max(-e.qty,0),Math.max(e.qty,0)];
    if(cell)return [...prior,bar('Now',events.map(print))];
    return [...prior,...Array.from({length:t},(_,i)=>bar(s.sub&&i===t-1?'Now':'+'+(i+1)*5+'s',events.filter(e=>e.trade&&e.i===i+1).map(print)))];
  }
  const caption=(s,ar)=>{
    if(s.cvd)return note((s.t?'':'09:30 ET · CVD reset to 0. Advance one step to see the first minute. ')+'Sampled NQ trades · Minute ending ET. Unknown size counts toward volume but adds zero to delta.');
    if(s.cell)return note('Two recent bars precede Now. Follow 20000.00 in the forming five-second bar. Both sides can trade here as quotes change.');
    return note('Five-second bars · Start is the last context bar. Count only columns marked + for this test.');
  };
  function footprint(s,ar){
    const shown=ar.slice(-3);
    while(shown.length<3)shown.push(null);
    const frame=(name,fn,css='')=>line([box(name,'dp-dim'),...shown.map(v=>v?fn(v):box(''))],css);
    const levels=steps(s.cvd?3:4,s.cell?-1:-3);
    const rows=levels.map(k=>line([box(price(s,k),k===0?'dp-watch':'dp-dim'),...shown.map((v,i)=>{
      const row=v?.slots[k];
      if(!row)return box('');
      const [b,a,u]=row;
      const strength=Math.min(.64,.14+Math.abs(a-b)/180);
      const color=a>b?'12,151,124':'212,75,91';
      return `<div class="dp-print${v===ar.at(-1)&&v.c===k?' dp-close':''}" style="background:rgba(${color},${strength})">${b}<i>×</i>${a}${u?'*':''}</div>`;
    })]));
    const cumulative=v=>sum(ar.slice(0,ar.indexOf(v)+1).map(x=>x.delta));
    return '<div class="dp-grid">'+frame('Price',v=>box(v.time),'dp-head')+rows.join('')+
      frame('Volume',v=>box(v.vol),'dp-sum')+frame('Delta',v=>box(signed(v.delta),tone(v.delta)))+
      (s.cvd?frame('Unknown',v=>box(v.unknown,v.unknown?'dp-watch':''))+frame('CVD',v=>box(signed(cumulative(v)),tone(cumulative(v)))):'')+'</div>'+
      note('<b>Bid × Ask</b> · Sells on the left, buys on the right. Delta = buys minus sells. The outline marks the latest close.'+(ar.some(v=>v.unknown)?' * Excludes 60 unclassified at that price.':''))+caption(s,ar);
  }

  function candles(s,data){
    const up='#3cdbb6',down='#ff818b',gold='#ffd384',muted='#94abc5';
    const context=[[6,8,5,7,57],[7,9,6,8,45],[8,9,7,7,68],[7,8,4,5,86],[5,6,3,4,64],[4,5,3,5,48],[5,6,2,3,77]];
    const ar=[...(s.cvd?[]:context.map(([o,h,l,c,vol])=>({o,h,l,c,vol}))),...data];
    const max=s.cvd?4:10,min=-4;
    const x=i=>12+i*(262/(s.cvd?3:s.cell?10:12)),y=k=>12+(max-k)*151/(max-min);
    const rect=(x,y,w,h,fill,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${opacity}"/>`;
    const txt=(x,y,val,color=muted,align='start')=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="${align}">${val}</text>`;
    const width=s.cvd?26:13;
    const marks=ar.map((v,i)=>{
      const center=x(i)+(s.cvd?30:0),col=v.c>v.o?up:v.o>v.c?down:gold;
      const vol=48*v.vol/(s.cvd?300:220);
      const target=(type,start,height)=>'<rect class="read-ring" data-mark="'+type+'" x="'+(center-width/2-3)+'" width="'+(width+6)+'" y="'+start+'" height="'+height+'" rx="2"/>';
      return (i===ar.length-1?target('wick',y(v.h)-5,10+y(v.l)-y(v.h))+target('amount',226-vol,vol+6):'')+rect(center-.8,y(v.h),1.6,y(v.l)-y(v.h),col)+
        rect(center-width/2,y(Math.max(v.o,v.c))-1,width,Math.max(2,Math.abs(y(v.c)-y(v.o))+1),col)+
        rect(center-width/2,229-vol,width,vol,col,.76)+
        (s.cvd||v.time==='Start'||i===ar.length-1&&i>9?txt(center,245,v.time,muted,'middle'):'');
    }).join('');
    const last=ar.at(-1),tick=s.cvd?2:3;
    const grid=steps(max,min).filter(k=>k%tick===0).map(k=>rect(0,y(k),268,1,'#243448')+(!last||Math.abs(k-last.c)>1?txt(274,y(k)+4,price(s,k)):'' )).join('');
    return facts([['Close',last?price(s,last.c):'—'],['Volume',last?.vol??0],['Bar Δ',signed(last?.delta??0)]])+
      `<svg class="dp-bars" viewBox="0 0 343 254" role="img" aria-label="Candles and volume in contracts">
      ${grid}${rect(0,172,268,1,'#364963')}${txt(274,190,'VOL')}
      ${!s.cvd?rect(x(9)-11,0,1,230,muted,.5):''}
      ${last?'<path d="M0 '+y(last.c)+'H268" stroke="'+gold+'" stroke-dasharray="2 3"/>'+txt(274,y(last.c)+4,price(s,last.c),gold):txt(18,69,'Waiting for first minute…')}
      ${marks}</svg>`+note('Wick = high to low. Body = open to close. Gold dashes mark the last print. Lower bars show volume.'+(!s.cvd?' The divider ends the lead-in.':''))+caption(s,data);
  }
  function draw(id,d,step,path,view,sub=0){
    const s=snapshot(id,step,path,sub);
    view=view||views(id)[0][0];
    const head=`<div class="dp-top"><span>${s.title}</span><span>${sub?'Filling · +'+(step*5+[0,.6,1.3,2,2.8,3.6,4.5][sub]).toFixed(1)+'s':'Step '+(step+1)+'/4'}</span></div>`;
    if(view==='screen'){
      const data=bars(s);
      return '<div class="dp-flow dp-screen">'+head+'<div class="dp-split"><div><div class="dp-title">5s candles · Volume</div>'+candles(s,data)+'</div><div><div class="dp-title">DOM · Resting orders</div>'+ladder(s)+'</div><div><div class="dp-title">Footprint · Executed trades</div>'+footprint(s,data)+'</div></div></div>';
    }
    const body=view==='dom'?ladder(s):view==='tape'?tape(s):view==='candles'?candles(s,bars(s)):footprint(s,bars(s));
    return '<div class="dp-flow">'+head+body+'</div>';
  }
  return {ids,views,draw};
})();

