// Four snapshots show a causal example, with one scale shared by both paths.
window.REPLAYS=Object.create(null);
window.Replay=(()=>{
  const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:10});
  const playLabel='▶ Play';
  const legend=(i,name)=>`<span class="rp-key rp-k${i}">${i===0?'●':'◆'} ${esc(name)}</span>`;
  const scaleCache=new WeakMap();
  function scale(d){
    if(scaleCache.has(d))return scaleCache.get(d);
    const vals=[...d[4][1],...d[5][1]],min=Math.min(...vals),max=Math.max(...vals);
    let step=1;
    if(max!==min){
      const aim=(max-min)/4,mag=10**Math.floor(Math.log10(aim));
      step=[1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(n=>n*mag>=aim)*mag;
    }
    const lower=Math.floor(min/step+1e-8)-(min===max?1:0);
    const upper=Math.ceil(max/step-1e-8)+(min===max?1:0);
    const ticks=Array.from({length:upper-lower+1},(_,i)=>+((lower+i)*step).toPrecision(12));
    const left=Math.max(42,10+Math.max(...ticks.map(n=>fmt(n).length))*7.4);
    const x=i=>left+((400-left)/3)*i;
    const y=n=>151-132*(n-ticks[0])/(ticks.at(-1)-ticks[0]);
    const out={ticks,x,y,left};
    scaleCache.set(d,out);
    return out;
  }
  function graph(d,step,mode){
    const {ticks,x,y,left}=scale(d);
    const paths=[0,1].filter(i=>mode===2||i===mode);
    const label=paths.map(i=>d[4+i][0]+'. '+d[4+i][1].slice(0,step+1).map((n,j)=>d[3][j]+' '+fmt(n)).join(', ')).join('. ');
    return `<svg class="rp-plot" viewBox="0 0 420 184" role="img" aria-label="${esc(d[1]+'. '+label)}">
      ${ticks.map(v=>`<text text-anchor="end" x="${left-8}" y="${y(v)+4}">${fmt(v)}</text><path d="M${left} ${y(v)}H410" stroke="currentColor" stroke-opacity="${v===0?.55:.14}" />`).join('')}
      <rect x="${x(step)-10}" y="7" width="20" height="155" fill="var(--ink)" opacity=".10" rx="7"/>
      ${d[3].map((s,i)=>`<path d="M${x(i)} 12V158" stroke="currentColor" opacity=".22" stroke-dasharray="2 4"/><text x="${x(i)}" y="177" text-anchor="middle" style="fill:${i===step?'var(--ink)':'currentColor'}">0${i+1}</text>`).join('')}
      ${paths.map(i=>{
        const nums=d[4+i][1].slice(0,step+1);
        return `<g class="rp-k${i}">${nums.slice(1).map((v,j)=>`<path class="rp-seg ${j===step-1?'rp-new':''}" pathLength="100" d="M${x(j)} ${y(nums[j])}L${x(j+1)} ${y(v)}" fill="none" stroke="currentColor" stroke-width="${i?2.5:3}" ${i?'stroke-dasharray="5 3"':''}/>`).join('')}
         ${nums.map((v,j)=>`<g transform="translate(${x(j)},${y(v)})"><circle r="10" class="read-ring" data-mark="point-${i}-${j}"/><title>${esc(d[4+i][0])} · ${fmt(v)}</title>${i?'<path d="M0 -5L5 0L0 5L-5 0Z" fill="currentColor" stroke="var(--card)" />':'<circle r="6.5" fill="currentColor" />'}</g>`).join('')}</g>`;
      }).join('')}</svg>`;
  }
  function readout(d,step,mode){
    return [0,1].filter(i=>mode===2||mode===i).map(i=>{
      const [name,values,explanations]=d[4+i],current=values[step];
      return `<div class="rp-path">${legend(i,name)}<strong>${fmt(current)}</strong><p>${esc(explanations[step])}</p></div>`;
    }).join('');
  }
  function controls(d,step,mode,id,view){
    const market=MarketReplay.render(id,d,step,mode,view);
    const useChart=market&&view!=='metric';
    const button=(action,label,off=false)=>`<button type="button" class="btn" data-rp="${action}" ${off?'disabled':''}>${esc(label)}</button>`;
    return `<div class="rp-options" role="group" aria-label="Compare replay paths">${[d[4][0],d[5][0],'Compare both'].map((s,i)=>`<button type="button" class="btn" data-rp="mode${i}" aria-pressed="${mode===i}">${i<2?legend(i,s):s}</button>`).join('')}</div>
      ${market}
      <div class="rp-stage">
        <div class="rp-viz">
          <div class="rp-unit">${esc(d[1])}</div>
          ${useChart?'':graph(d,step,mode)}
          <div class="rp-stops" role="group" aria-label="Choose a replay step">${d[3].map((s,i)=>`<button type="button" data-rp="step${i}" aria-pressed="${i===step}"><small>0${i+1}</small>${esc(s)}</button>`).join('')}</div>
        </div>
        <div class="rp-describe" aria-live="polite" aria-atomic="true">
          <div class="rp-stage-name" data-unit="${esc(d[1])}">${step+1} / 4 &nbsp; ${esc(d[3][step])}</div>
          ${readout(d,step,mode)}
        </div>
      </div>
      <div class="rp-nav">${button('play',step===3?'▶ Replay':playLabel)}${button('back','← Back',step===0)}${button('next',step===2?'Reveal ending':step===3?'Finished':'Next →',step===3)}${button('start','Restart')}
        <label>Step time <select data-rp-speed aria-label="Time per step">${[3,7,12,18].map(s=>`<option value="${s}" ${s===7?'selected':''}>${s}s</option>`).join('')}</select></label>
      </div>
      ${step===2?'<p class="rp-think">Before the ending, explain what changed. What do you expect next?</p>':''}
      ${step===3?`<div class="rp-finish"><b>Check your reasoning</b> ${mode===2?'Compare the final values. What explains the difference or why they match?':'Choose Compare both to put the other outcome on the same scale.'}</div>`:''}`;
  }
  function draw(id){
    const d=REPLAYS[id];
    if(!d)return '';
    Guide.schedule();
    const mode=MarketReplay.views(id).length?0:2;
    return `<section class="rp" data-replay="${id}" data-step="0" data-mode="${mode}" aria-label="Interactive replay">
      <div class="teach-tag">Interactive replay · Simulated example</div>
      <h4>${esc(d[0])}</h4><p>${esc(d[2])}</p>
      <div class="read-tools"><button type="button" data-read-toggle aria-pressed="true">Guided reading · On</button><small>Select a numbered cue to highlight its evidence. Use Next for a new checkpoint.</small></div>
      <div class="rp-body">${controls(d,0,mode,id)}</div>
      <div class="rp-deeper"><h4>${esc(d[6][0])}</h4><p>${esc(d[6][1])}</p>${courseSources({refs:TUTORS[id].refs})}</div>
    </section>`;
  }
  let playing=null,timer=null;
  function stop(){
    clearTimeout(timer);
    if(playing){
      const b=playing.querySelector('[data-rp="play"]');
      if(b)b.textContent=+playing.dataset.step===3?'▶ Replay':playLabel;
    }
    playing=null;
  }
  function update(el,step,mode){
    const speed=el.querySelector('[data-rp-speed]').value;
    const focus=el.contains(document.activeElement)?document.activeElement.dataset.rp:null;
    el.dataset.step=step;
    el.dataset.sub=0;
    el.dataset.mode=mode;
    el.querySelector('.rp-body').innerHTML=controls(REPLAYS[el.dataset.replay],step,mode,el.dataset.replay,el.dataset.view);
    el.querySelector('[data-rp-speed]').value=speed;
    Guide.refresh(el);
    const play=el.querySelector('[data-rp="play"]');
    if(playing===el)play.textContent='Ⅱ Pause';
    if(focus){
      let target=el.querySelector(`[data-rp="${focus}"]`);
      (target?.disabled?play:target)?.focus({preventScroll:true});
    }
  }
  function tick(el){
    clearTimeout(timer);
    const parts=MarketReplay.substeps(el);
    timer=setTimeout(()=>{
      if(!el.isConnected||playing!==el||document.hidden)return stop();
      const sub=+(el.dataset.sub||0)+1;
      if(sub<parts){
        el.dataset.sub=sub;
        MarketReplay.advance(el,sub);Guide.refresh(el,true);
        return tick(el);
      }
      const step=+el.dataset.step+1;
      if(step===3)stop();
      update(el,step,+el.dataset.mode);
      if(playing===el)tick(el);
    },Number(el.querySelector('[data-rp-speed]').value)*1000/parts);
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-read-toggle],[data-cue]'))stop();
    const b=e.target.closest('[data-rp]');
    if(!b)return;
    const el=b.closest('[data-replay]'),action=b.dataset.rp,step=+el.dataset.step,mode=+el.dataset.mode,was=playing===el;
    stop();
    if(action==='play'){
      if(was)return;
      if(step===3)update(el,0,mode);
      playing=el;el.querySelector('[data-rp="play"]').textContent='Ⅱ Pause';
      tick(el);
    }else if(action.startsWith('view-')){
      const sub=+(el.dataset.sub||0),target=action.slice(5);
      const inspected=Array.from(el.querySelectorAll('.mk-select input'),e=>e.value);
      el.dataset.view=target;
      update(el,step,mode);
      if(sub&&target!=='metric'){
        el.dataset.sub=sub;
        MarketReplay.advance(el,sub);
      }
      el.querySelectorAll('.mk-select input').forEach((input,i)=>{
        if(inspected[i]!==undefined){input.value=inspected[i];input.dispatchEvent(new Event('input',{bubbles:true}))}
      });
    }else if(action.startsWith('mode')){
      const sub=+el.dataset.sub||0;
      update(el,step,+action.at(-1));
      if(sub){el.dataset.sub=sub;MarketReplay.advance(el,sub)}
    }
    else if(action.startsWith('step'))update(el,+action.at(-1),mode);
    else update(el,action==='start'?0:step+(action==='next'?1:-1),mode);
    if(+el.dataset.sub)Guide.refresh(el,true);
  });
  document.addEventListener('change',e=>{
    if(e.target.matches('[data-rp-speed]')&&playing?.contains(e.target))tick(playing);
    if(e.target.matches('#teach-gallery .teach-select'))stop();
  });
  document.addEventListener('nq:page',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  return {draw};
})();
