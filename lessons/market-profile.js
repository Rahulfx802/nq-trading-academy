// Cumulative volume, time brackets and anchored trades use different units.
// Prices are the synthetic levels in REPLAYS. No order direction is inferred.
window.ProfileReplay=(()=>{
  const ids=['m24','m25','a-amt','a-avwap','a-developing','a-nodes'];
  function views(id){
    if(id==='m25')return [['tpo','Candles + TPO'],['split','Split letters']];
    if(id==='a-amt')return [['auction','Candles + volume'],['ladder','Volume profile']];
    if(id==='a-avwap')return [['vwap','Price + AVWAP'],['tape','Trade log']];
    return [['ladder','Volume profile'],['history','Row history']];
  }
  const gold='#ffcb70',blue='#66beff',teal='#44d9be',rose='#ff7c8f',muted='#a7bcd1',grid='#23374d';
  const sum=arr=>arr.reduce((a,b)=>a+b,0);
  const dec=n=>n.toFixed(2);
  const join=(arr,f)=>arr.map(f).join('');
  const panel=(stats,body,guide)=>`<div class="mp-panel"><div class="mp-top">${join(stats,([k,v])=>`<span>${k} <b>${v}</b></span>`)}</div>${body}<div class="mp-guide">${guide}</div></div>`;
  const svg=(label,body)=>`<svg class="mp-svg" viewBox="0 0 320 232" role="img" aria-label="${label}">${body}</svg>`;
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="1"/>`;
  const line=(x,y,X,Y,c=grid,w=1,dash='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`;
  const txt=(x,y,s,c=muted,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}">${s}</text>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  function candle(x,y,[o,h,l,c],partial=false){
    const paint=c===o?muted:c>o?teal:rose,top=Math.min(y(o),y(c)),height=Math.max(2,Math.abs(y(c)-y(o)));
    return `<g><title>O ${o} · H ${h} · L ${l} · ${partial?'Last':'C'} ${c}</title>${line(x,y(h),x,y(l),paint,1.8)}${rect(x-8,top,16,height,paint)}${partial&&height>3?rect(x-6,top+2,12,height-4,'#0c1522'):''}</g>`;
  }
  const bracket=['A','B','C','D'];
  function tpo(step,path,view){
    const split=view==='split';
    const bars=[[101,104,100,103],[103,105,101,104],[104,108,104,path?104:107],path?[104,105,101,102]:[107,110,106,109]].slice(0,step+1);
    const y=p=>200-(p-100)*17;
    const colors=[blue,'#bbadff',teal,gold];
    const stats=[['Last',bars[step][3]],['30 min',bracket[step]],['Initial range',step?'100–105':'forming']];
    let g=txt(74,13,'30 min')+txt(213,13,split?'Split TPO':'TPO')+txt(301,13,'Px');
    const alt=[];
    for(let p=110;p>=100;p--){
      let n=0,labels='';
      g+=line(4,y(p),282,y(p))+txt(301,y(p)+4,p,p===bars[step][3]?gold:muted);
      bars.forEach(([,h,l],i)=>{
        if(p<l||p>h)return;
        const x=167+(split?i:n)*27;
        g+=rect(x-12,y(p)-7.5,24,15,colors[i])+txt(x,y(p)+4,bracket[i],'#0c1522');
        n++; labels+=bracket[i];
      });
      if(n)alt.push(p+' '+labels);
    }
    if(step>0)g+=line(4,y(105),149,y(105),gold,1.3,'4 3')+line(4,y(100),149,y(100),gold,1.3,'4 3');
    g+=line(149,22,149,209);
    bars.forEach((b,i)=>{
      const x=22+35*i;
      g+=candle(x,y,b)+txt(x,226,bracket[i],colors[i]);
      if(split)g+=txt(167+i*27,226,bracket[i],colors[i]);
    });
    const tip=['Read across at 104. The wick touched it, so A appears there even though the candle closed lower.',
      'The dashed lines mark the first hour’s low and high. A and B both traded at every whole price from 101 through 104.',
      'Count letters above 105. C alone has visited those rows so far.',
      path?'D returned inside the opening range. At 107 only C remains, even though price reached 108.':'At 107, C and D now sit together. Both half hours traded above the first hour’s high.'][step];
    return panel(stats,svg('30-minute closes '+bars.map(b=>b[3]).join(', ')+'. Letters at each price. '+alt.join(', '),g),
      (split?'Each column keeps its half-hour slot. ':'Each row packs the letters left. ')+tip);
  }

  // In ascending price order. Each batch adds to the previous profile.
  function batches(id,path){
    if(id==='m24')return [[100,101,102],[[80,50,20],[0,40,0],path?[60,0,0]:[0,0,60],[0,0,90]]];
    if(id==='a-developing')return [[100,101],[[40,20],[0,30],[5,0],path?[0,10]:[10,0]]];
    if(id==='a-nodes')return [[99,100,101],[[100,20,100],path?[100,20,100]:[0,20,0],path?[100,20,100]:[0,20,0],path?[250,50,250]:[0,50,0]]];
    // Every interval adds 100. The distribution on either side of 100 is illustrative.
    return [[99.50,99.75,100,100.25,100.50,100.75],[
      [7,29,44,20,0,0],[0,4,26,42,28,0],
      path?[12,42,31,13,2,0]:[0,0,10,37,38,15],
      path?[22,39,24,11,4,0]:[0,0,20,22,46,12]
    ]];
  }
  function snapshot(id,path,step){
    const [prices,adds]=batches(id,path);
    const totals=prices.map((_,i)=>sum(adds.slice(0,step+1).map(q=>q[i])));
    const max=Math.max(...totals);
    const rows=prices.map((p,i)=>({p,v:totals[i],add:adds[step][i],leader:totals[i]===max})).reverse();
    return {rows,max,total:sum(totals)};
  }
  function ladder(state,focus){
    const {rows,max}=state;
    return `<div class="mp-ladder"><div class="mp-line mp-head"><span>Price</span><span>Volume</span><span>Total</span><span>New</span></div>${join(rows,({p,v,add,leader})=>
      `<div class="mp-line ${(focus?focus===p:leader)?'mp-lead':''}"><span>${dec(p)}</span><span class="mp-bar"><i style="width:${100*(v-add)/max}%"></i><i style="width:${100*add/max}%"></i></span><span>${v}</span><span>${add?'+'+add:'·'}</span></div>`
    )}</div>`;
  }
  function history(id,path,step,d){
    const states=Array.from({length:step+1},(_,i)=>snapshot(id,path,i));
    const cols=[0,1,2,3];
    const head=i=>id==='a-developing'?d[3][i]:i?'+'+i:'Start';
    return `<div class="mp-grid"><span class="mp-label">Price</span>${join(cols,i=>`<span class="mp-label">${i<=step?head(i):'·'}</span>`)}
      ${join(states[0].rows,({p},j)=>`<span>${p}</span>${join(cols,i=>{
        if(i>step)return '<span>·</span>';
        const {v,leader}=states[i].rows[j];
        return `<span class="${leader?'mp-poc':''}" style="background:rgba(56,136,201,${.07+.43*v/states[i].max})">${v}</span>`;
      })}`)}
      <span class="mp-label">Total</span>${join(cols,i=>`<span>${states[i]?.total??'·'}</span>`)}</div>`;
  }
  function profile(id,d,step,path,view){
    const state=snapshot(id,path,step);
    const {rows,max,total}=state;
    let stats,tip;
    if(id==='a-nodes'){
      const ratio=100*rows[1].v/((rows[0].v+rows[2].v)/2);
      stats=[['Center',ratio+'%'],['Neighbors',rows[0].v+' each'],['Vol',total]];
      tip=ratio<50?'The gold row at 100 still trades less than half the average of its neighbors.':ratio<100?'The center has crossed the 50% threshold but still trails both neighbors.':'The middle now has the longest bar. Its local valley is gone.';
    }else{
      const poc=rows.find(r=>r.leader).p;
      const lead=max-rows.map(r=>r.v).sort((a,b)=>b-a)[1];
      stats=[['POC',poc],['Lead',lead],['Vol',total]];
      tip=`The longest row leads by ${lead} contracts. With the leader unchanged, ${lead+1} more at the runner-up would move the POC.`;
    }
    if(view==='history')return panel(stats,history(id,path,step,d),'Read left to right. Each column shows cumulative volume at that step. Gold outlines the busiest row or tied rows.');
    return panel(stats,ladder(state,id==='a-nodes'?100:null),'Bright segments show new volume. Bars scale to this panel’s busiest row. '+tip);
  }
  function auction(step,path,view){
    const state=snapshot('a-amt',path,step),{rows,total,max}=state;
    const above=sum(rows.map(r=>r.p>100?r.v:0));
    const stats=[['Above 100',above+' / '+total],['Share',100*above/total+'%']];
    if(view==='ladder')return panel(stats,ladder(state,100),'Gold marks the boundary. Count only rows above it. The bright part of each row shows contracts added in this interval.');
    const bars=[step===0?[99.75,100.25,99.50,100]:[99.75,100.50,99.50,100.25]];
    if(step>1)bars.push(path?[100.25,100.50,99.50,step===2?99.75:100.50]:[100.25,100.75,100,step===2?100.25:100.50]);
    const y=p=>130-(p-100)*144;
    const partial=step%2===0;
    const last=bars.at(-1)[3];
    stats.push([partial?'Last':'Close',dec(last)]);
    let g=txt(53,14,'5 min')+txt(178,14,'Volume')+txt(291,14,'Price');
    for(const {p,v} of rows){
      const color=p===100?gold:p>100?teal:blue;
      g+=line(6,y(p),260,y(p),p===100?gold:grid,1,p===100?'4 3':'');
      if(v)g+=rect(113,y(p)-10,102*v/max,20,color);
      g+=txt(252,y(p)+4,v,color,'end')+txt(316,y(p)+4,dec(p),color,'end');
    }
    g+=line(103,21,103,216);
    bars.forEach((b,i)=>{const x=29+46*i;g+=candle(x,y,b,partial&&i===bars.length-1)+txt(x,228,i?'5–10':'0–5')});
    return panel(stats,svg('Five-minute candles. '+(partial?'Last bar still open. ':'')+'Volume by price. '+rows.map(r=>r.p+' × '+r.v).join(', '),g),
      (partial?'The current five-minute candle is still forming. ':'The five-minute candle has closed. ')+
      'Teal bars count trades above 100. Gold sits exactly on the boundary and stays out of that count.');
  }
  function anchored(step,path,view){
    const sizes=[13,13,13,path?39:1];
    let volume=0,value=0;
    const prints=[100,102,101,105].slice(0,step+1).map((price,i)=>{
      volume+=sizes[i];value+=sizes[i]*price;
      return {price,size:sizes[i],volume,avg:value/volume};
    });
    const {price,avg,size}=prints.at(-1);
    const stats=[['AVWAP',dec(avg)],['Last',dec(price)],['Vol',volume]];
    if(view==='tape'){
      const head=['Fill','Price','Qty','Total','AVWAP'];
      const tape=`<div class="mp-grid mp-tape">${join(head,h=>`<span class="mp-label">${h}</span>`)}
        ${join(prints,(r,i)=>join([i+1,dec(r.price),r.size,r.volume,dec(r.avg)],s=>`<span class="${i===step?'mp-active':''}">${s}</span>`))}</div>`;
      return panel(stats,tape,`Multiply each price by its quantity. The sum so far is ${value.toLocaleString('en-US')}. Divide by ${volume} contracts to get ${dec(avg)}.`);
    }
    const x=i=>33+i*66,y=p=>135-(p-100)*20;
    let g=txt(11,13,'● Price',blue,'start')+txt(95,13,'━ AVWAP',gold,'start')+txt(255,13,'Fill size',muted);
    for(let p=100;p<=105;p++)g+=line(7,y(p),267,y(p))+txt(316,y(p)+4,p,muted,'end');
    g+=line(7,153,267,153)+line(7,210,267,210)+line(x(0),24,x(0),152,muted,1,'3 3');
    prints.forEach((r,i)=>{
      const h=r.size*1.1;
      if(i)g+=line(x(i-1),y(prints[i-1].price),x(i),y(r.price),blue,1.6,'4 3')+line(x(i-1),y(prints[i-1].avg),x(i),y(r.avg),gold,2.6);
      g+=dot(x(i),y(r.price),5,blue)+dot(x(i),y(r.avg),3,gold)
        +rect(x(i)-13,210-h,26,h,blue)+txt(x(i),205-h,r.size,blue)+txt(x(i),227,i?'#'+(i+1):'Anchor');
    });
    return panel(stats,svg('Prints, sizes and anchored volume weighted averages. '+prints.map(r=>r.price+' × '+r.size+' → '+dec(r.avg)).join(', '),g),
      `Each dot is one trade. The bars show size. The latest fill is ${size} of ${volume} contracts (${(100*size/volume).toFixed(1)}% of volume), so it carries that weight in the new average.`);
  }
  function draw(id,d,step,path,view){
    if(id==='m25')return tpo(step,path,view);
    if(id==='a-amt')return auction(step,path,view);
    if(id==='a-avwap')return anchored(step,path,view);
    return profile(id,d,step,path,view);
  }
  return {ids,views,draw};
})();

