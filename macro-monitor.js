/* Native macro monitor. Only reads a small, public, independently collected JSON snapshot.
 * No embeds, external chart library, client-side API credentials, or learning-state changes. */
(() => {
  const home = document.getElementById('page-monitor');
  const root = document.getElementById('macroCards');
  const status = document.getElementById('macroStatus');
  const freshness = document.getElementById('macroFreshness');
  const refresh = document.getElementById('macroRefresh');
  if (!home || !root || !status || !freshness || !refresh) return;

  const SNAPSHOT = 'https://raw.githubusercontent.com/Rahulfx802/nq-trading-academy/macro-data/macro-snapshot.json';
  const CACHE_KEY = 'nq_macro_snapshot_v1';
  const BOOTSTRAP = 'macro-bootstrap.json';
  const POLL_MS = 30000;
  const groups = [
    { title: 'Index futures', cards: [
      { id: 'nq', title: 'Nasdaq-100 futures', code: 'NQ', unit: 'index', color: '#2dd4bf' },
      { id: 'es', title: 'S&P 500 futures', code: 'ES', unit: 'index', color: '#60a5fa' }
    ] },
    { title: 'Rates & funding', cards: [
      { id: 'us2y', title: 'US 2Y yield', code: 'US02Y', unit: 'rate', color: '#60a5fa', description: 'Short-term Fed expectations.' },
      { id: 'us10y', title: 'US 10Y yield', code: 'US10Y', unit: 'rate', color: '#38bdf8', description: 'Long-term discount rates.' },
      { id: 'spread', title: '10Y − 2Y spread', code: '2s10s', unit: 'spread', color: '#2dd4bf', description: 'Treasury curve slope.' },
      { id: 'effr', title: 'Effective Fed funds', code: 'EFFR', unit: 'rate', color: '#a78bfa', description: 'Actual overnight funds rate.' },
      { id: 'real10y', title: 'US 10Y real yield', code: 'TIPS', unit: 'rate', color: '#5e9fe6', description: 'Inflation-adjusted Treasury yield.' },
      { id: 'sofr', title: 'SOFR', code: 'SOFR', unit: 'rate', color: '#54bfa6', description: 'Overnight secured funding rate.' }
    ] },
    { title: 'Currencies & volatility', cards: [
      { id: 'dxy', title: 'US Dollar Index', code: 'DXY', unit: 'percent', color: '#eab54e', description: 'Broad dollar strength.' },
      { id: 'usdjpy', title: 'USD / JPY', code: 'USDJPY', unit: 'percent', color: '#34d399', description: 'Yen per dollar; carry context.' },
      { id: 'eurusd', title: 'EUR / USD', code: 'EURUSD', unit: 'fx4', color: '#5aaeff', description: 'Dollar per euro.' },
      { id: 'vix', title: 'S&P 500 volatility', code: 'VIX', unit: 'points', color: '#c084fc', description: '30-day equity implied volatility.' },
      { id: 'vxn', title: 'Nasdaq volatility', code: 'VXN', unit: 'points', color: '#f78c74', description: 'Nasdaq-100 implied volatility.' },
      { id: 'move', title: 'Bond volatility', code: 'MOVE', unit: 'points', color: '#f0b45e', description: 'US Treasury implied volatility.' }
    ] },
  ];
  // The five highest-weight names in each dated published list; prices update independently.
  const stocks = [
    {id:'aapl', title:'Apple', code:'AAPL', nq:1, es:1},
    {id:'msft', title:'Microsoft', code:'MSFT', nq:2, es:2},
    {id:'nvda', title:'NVIDIA', code:'NVDA', nq:3, es:3},
    {id:'amzn', title:'Amazon', code:'AMZN', nq:4, es:4},
    {id:'mu', title:'Micron', code:'MU', nq:5, es:null},
    {id:'avgo', title:'Broadcom', code:'AVGO', nq:null, es:5}
  ].map(x=>({...x,unit:'dollar',color:'#69a9e8'}));
  const items = groups.flatMap(g => g.cards);
  const extraIds = ['fed_lo','fed_hi','boj_call','jgb10','ecb_dep','ecb10','fxi'];
  const byId = Object.fromEntries([...items,...stocks,{id:'fxi',title:'China large-cap ETF',code:'FXI',unit:'dollar',color:'#82cb81'}].map(item=>[item.id,item]));
  // Official published meeting dates, checked 29 Dec 2026. October 2027 Fed strategy-only meeting is excluded.
  const banks = [
    { name: 'Fed (FOMC)', url: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm', note: 'Decision 2:00 pm ET', dates: ['2027-01-27','2027-03-17','2027-04-28','2027-06-09','2027-07-28','2027-09-15','2027-11-17','2028-01-26'] },
    { name: 'BOJ (Japan)', url: 'https://www.boj.or.jp/en/mopo/mpmsche_minu/', note: 'Meeting end · release time varies', dates: ['2027-01-22','2027-03-18','2027-04-28','2027-06-11','2027-07-22','2027-09-22','2027-10-29','2027-12-17'] },
    { name: 'ECB (Europe)', url: 'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html', note: 'Policy decision and press conference', dates: ['2027-02-04','2027-03-18','2027-04-29','2027-06-10','2027-07-22','2027-09-09','2027-10-28','2027-12-16','2028-02-03'] }
  ];
  const week = document.querySelector('[data-macro-range="1W"]');
  const day = week.cloneNode(false);
  day.dataset.macroRange = day.textContent = '1D';
  day.title = 'Latest reading vs previous available date';
  day.setAttribute('aria-label', '1D · '+day.title);
  week.before(day);

  const styles = document.createElement('style');
  styles.textContent = `
    .topbar .search { min-width:0 }
    .ny-clock { margin-left:auto; display:flex; align-items:center; gap:12px; white-space:nowrap;
      font:600 12px Inter,sans-serif; color:var(--muted) }
    .ny-clock time { font:600 13px 'JetBrains Mono',monospace; color:var(--fg); font-variant-numeric:tabular-nums }
    .ny-clock span { border-right:1px solid var(--border); padding-right:12px }
    .ny-clock b {color:var(--primary); font-size:11px; letter-spacing:.08em}
    .macro-period {flex-wrap:wrap}
    @media(max-width:760px){.ny-clock span{display:none}.ny-clock{gap:5px}.ny-clock time{font-size:11px}}
    .macro-monitor .macro-chart-card:is(:hover,:focus-within,:active) {
      border-color:color-mix(in srgb,var(--primary) 60%,var(--border));
      box-shadow:0 0 12px color-mix(in srgb,var(--primary) 10%,transparent);
    }
    .macro-chart-card .macro-interactive-canvas:focus-visible {outline:none}
    @media(forced-colors:active){.macro-chart-card:focus-within{outline:2px solid Highlight}}
    @media(prefers-reduced-motion:no-preference){
      @keyframes nqEnter {from{opacity:.55;transform:translateY(4px)}}
      @keyframes nqTip {from{opacity:0;transform:translateY(3px)}}
      .page.active {animation:nqEnter .19s ease-out}
      .macro-chart-tip:not([hidden]) {animation:nqTip .12s ease-out;transition:left 70ms linear,top 70ms linear}
      .macro-chart-card {transition:border-color .16s ease,box-shadow .16s ease}
      .macro-period button {transition:background-color .16s,box-shadow .16s,transform .16s;border-radius:6px}
      .macro-period button[aria-pressed=false]:hover {background-color:var(--primary-soft)}
      .macro-period button:active {transform:scale(.94)}
    }`;
  document.head.append(styles);
  const clock = document.createElement('div');
  clock.className='ny-clock';
  clock.title='New York · Eastern Time';
  clock.innerHTML='<span></span><time></time><b></b>';
  document.querySelector('.topbar .search').after(clock);
  const zone = {timeZone:'America/New_York'};
  const dateFormat = new Intl.DateTimeFormat('en-US',{...zone,weekday:'short',month:'short',day:'numeric'});
  const timeFormat = new Intl.DateTimeFormat('en-US',{...zone,hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit',timeZoneName:'short'});
  function updateClock(){
    clock.hidden=!home.classList.contains('active') && !document.getElementById('page-home').classList.contains('active');
    clock.style.display=clock.hidden?'none':'flex';
    if(clock.hidden || document.hidden)return;
    const now=new Date();
    const [time,abbr]=timeFormat.format(now).split(' ');
    clock.children[0].textContent='New York · '+dateFormat.format(now);
    clock.children[1].textContent=time;
    clock.children[2].textContent=abbr;
  }
  updateClock();
  setInterval(updateClock,1000);
  document.addEventListener('nq:page',updateClock);
  document.addEventListener('visibilitychange',updateClock);
  const rangeButtons = [...document.querySelectorAll('[data-macro-range]')];
  const ranges = { '1W': 7, '1M': 30, '3M': 90, '12M': 365 };
  const labels = { '1D':'1D', '1W': '1W', '1M': '1M', '3M': '3M', '12M': '1Y' };
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  const validSources = new Set(['US Treasury', 'New York Fed', 'FRED', 'Yahoo Finance', 'Japan MOF', 'Bank of Japan', 'ECB']);
  let range = '3M', lastChecked = 0, busy = false, snapshot = null, cached = false;
  let resizeObserver = null, drawJobs = [];

  const visible = () => home.classList.contains('active') && document.visibilityState !== 'hidden';
  const niceTime = value => {
    if (typeof value !== 'string') return '—';
    if (datePattern.test(value)) return value;
    const t = new Date(value);
    return Number.isFinite(t.getTime()) ? t.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }) : '—';
  };
  const signed = (v, digits) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(digits);
  function valueText(v, item) {
    if (!Number.isFinite(v)) return '—';
    if (item.unit === 'rate') return v.toFixed(2) + '%';
    if (item.unit === 'spread') return signed(v * 100, 0) + ' bp';
    if (item.unit === 'fx4') return v.toFixed(4);
    if (item.unit === 'index') return v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
    if (item.unit === 'dollar') return '$' + v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
    return v.toFixed(2);
  }
  function changeText(current, prior, item, includePrice = false) {
    if (!Number.isFinite(current) || !Number.isFinite(prior)) return { text: 'n/a', direction: 'flat' };
    const diff = current - prior;
    let d = diff, unit = ' pts', digits = 2, prefix = '';
    if (item.unit === 'rate' || item.unit === 'spread') { d *= 100; unit = ' bp'; digits = 0; }
    else if (['percent','fx4','dollar','index'].includes(item.unit)) {
      if (!prior) return { text: 'n/a', direction: 'flat' };
      d = diff / prior * 100; unit = '%'; digits = 2;
      if (includePrice) {
        const priceDigits = item.unit === 'fx4' ? 4 : 2;
        const abs = Math.abs(diff).toFixed(priceDigits);
        prefix = (diff > 0 ? '+' : diff < 0 ? '−' : '') + (item.unit === 'dollar' ? '$' : '') + abs + ' / ';
      }
    }
    const rounded = Math.round(d * 10 ** digits) / 10 ** digits;
    return { text: prefix + signed(rounded, digits) + unit, direction: rounded > 0 ? 'up' : rounded < 0 ? 'down' : 'flat' };
  }

  function normalized(raw) {
    if (!raw || raw.schema !== 1 || !Number.isFinite(Date.parse(raw.generated_at)) || !raw.series || typeof raw.series !== 'object') throw Error('Invalid snapshot');
    const series = {};
    for (const id of [...items.map(item => item.id), ...stocks.map(item=>item.id), ...extraIds]) {
      const s = raw.series[id];
      if (!s || !validSources.has(s.source) || typeof s.symbol !== 'string' ||
          !Array.isArray(s.points) || !Number.isFinite(Date.parse(s.as_of))) continue;
      const map = new Map();
      for (const p of s.points.slice(-500)) {
        if (Array.isArray(p) && typeof p[0] === 'string' && datePattern.test(p[0]) &&
            Number.isFinite(Date.parse(p[0])) && Number.isFinite(p[1])) map.set(p[0], p[1]);
      }
      const points = [...map].sort((a, b) => a[0].localeCompare(b[0]));
      if (points.length < 2) continue;
      series[id] = { source: s.source, symbol: s.symbol, frequency: s.frequency === 'market' ? 'market' : s.frequency === 'monthly' ? 'monthly' : 'daily',
        as_of: s.as_of, fetched_at: s.fetched_at, status: s.status === 'carried' ? 'carried' : 'ok', points };
    }
    if (!Object.keys(series).length) throw Error('No valid market observations');
    return { schema: 1, generated_at: raw.generated_at, series };
  }

  function sourceUrl(s) {
    if (s.source === 'US Treasury') return 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=' + (s.symbol === '10Y real' ? 'daily_treasury_real_yield_curve' : 'daily_treasury_yield_curve');
    if (s.source === 'New York Fed') return 'https://www.newyorkfed.org/markets/reference-rates/' + (s.symbol === 'SOFR' ? 'sofr' : 'effr');
    if (s.source === 'Japan MOF') return 'https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/index.htm';
    if (s.source === 'Bank of Japan') return 'https://www.boj.or.jp/en/statistics/market/short/mutan/index.htm';
    if (s.source === 'ECB') return 'https://data.ecb.europa.eu/';
    if (s.source === 'FRED') return 'https://fred.stlouisfed.org/series/' + encodeURIComponent(s.symbol);
    return 'https://finance.yahoo.com/quote/' + encodeURIComponent(s.symbol) + '/';
  }
  function add(parent, tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    parent.appendChild(node);
    return node;
  }
  function period(points, key = range) {
    if(key==='1D') return {history:points.slice(-2),base:points.at(-2)??null};
    const end = Date.parse(points.at(-1)[0]), cutoff = end - ranges[key] * 86400000;
    let start = points.length - 1; while (start >= 0 && Date.parse(points[start][0]) > cutoff) start--;
    const sufficient = start >= 0 || Date.parse(points[0][0]) - cutoff <= 7 * 86400000;
    if (start < 0) start = 0;
    const history = points.slice(start);
    return { history: history.length >= 2 ? history : points.slice(-2), base: sufficient ? points[start] : null };
  }
  const historyFor = points => period(points).history;
  const shortDate = (d,year=false) => new Date(d+'T00:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',month:'short',...(year?{year:'2-digit'}:{day:'numeric'})});
  function chartLabel(v,item) {
    if(item.unit==='index')return v>=1000?(v/1000).toFixed(1)+'k':v.toFixed(0);
    if(item.unit==='dollar')return '$'+(v>=1000?(v/1000).toFixed(1)+'k':v.toFixed(0));
    if(item.unit==='spread')return Math.round(v*100)+'bp';
    if(item.unit==='rate')return v.toFixed(2)+'%';
    if(item.unit==='fx4')return v.toFixed(3);
    return v.toFixed(1);
  }
  function drawChart(job) {
    const {canvas,points,item,tip}=job, rect=canvas.getBoundingClientRect();
    const w=Math.round(rect.width),h=Math.round(rect.height);
    if(w<45||h<35||points.length<2)return;
    const ratio=Math.min(window.devicePixelRatio||1,2);
    canvas.width=w*ratio;canvas.height=h*ratio;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    ctx.scale(ratio,ratio);
    const css=getComputedStyle(canvas),ink=css.color||'#8b98a6',compact=w<130;
    const values=points.map(p=>p[1]),lo=Math.min(...values),hi=Math.max(...values);
    const pad=hi===lo?Math.max(Math.abs(hi)*.003,.0001):(hi-lo)*.09;
    const low=lo-pad,high=hi+pad,first=Date.parse(points[0][0]),last=Date.parse(points.at(-1)[0]);
    const left=compact?4:42,right=w-4,top=8,bottom=h-18;
    const Y=v=>top+(high-v)/(high-low)*(bottom-top);
    const coords=points.map(([d,v])=>[left+(Date.parse(d)-first)/(last-first||1)*(right-left),Y(v)]);
    job.coords=coords;job.width=w;job.height=h;
    ctx.font='9px ui-monospace, monospace';ctx.textBaseline='middle';ctx.fillStyle=ink;
    ctx.lineWidth=.6;ctx.strokeStyle=ink;ctx.globalAlpha=.18;
    [hi,(hi+lo)/2,lo].forEach((v,i)=>{if(i===1&&compact)return;const y=Y(v);ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(right,y);ctx.stroke();});
    ctx.globalAlpha=.85;
    if(!compact){ctx.textAlign='right';ctx.fillText(chartLabel(hi,item),left-4,Math.max(6,Y(hi)));if(hi!==lo)ctx.fillText(chartLabel(lo,item),left-4,Math.min(bottom,Y(lo)));}
    ctx.textAlign='left';ctx.fillText(shortDate(points[0][0],range==='12M'),left,h-7);
    ctx.textAlign='right';ctx.fillText(shortDate(points.at(-1)[0],range==='12M'),right,h-7);
    if(w>=240){const mid=Math.floor(points.length/2);ctx.textAlign='center';ctx.fillText(shortDate(points[mid][0],range==='12M'),coords[mid][0],h-7);}
    ctx.globalAlpha=1;
    const trace=()=>{ctx.beginPath();coords.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));};
    const grad=ctx.createLinearGradient(0,top,0,bottom);grad.addColorStop(0,item.color+'25');grad.addColorStop(1,item.color+'00');
    trace();ctx.lineTo(coords.at(-1)[0],bottom);ctx.lineTo(coords[0][0],bottom);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
    trace();ctx.strokeStyle=item.color;ctx.lineWidth=1.6;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
    const index=Number.isInteger(job.active)?job.active:points.length-1;
    const [x,y]=coords[index];ctx.beginPath();ctx.arc(x,y,2.6,0,Math.PI*2);ctx.fillStyle=item.color;ctx.fill();
    if(Number.isInteger(job.active)){
      ctx.strokeStyle=ink;ctx.globalAlpha=.65;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x,bottom);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
      tip.hidden=false;tip.textContent=shortDate(points[index][0])+' · '+valueText(points[index][1],item);
      tip.style.left=Math.max(3,Math.min(x-55,w-tip.offsetWidth-3))+'px';
      tip.style.top=Math.max(0,Math.min(y-30,bottom-24))+'px';
    }else tip.hidden=true;
  }
  function makeChart(parent,points,item,cls='macro-chart') {
    parent.classList.add('macro-chart-card');
    const host=add(parent,'div',cls),canvas=add(host,'canvas','macro-interactive-canvas'),tip=add(host,'span','macro-chart-tip');
    tip.hidden=true;canvas.tabIndex=0;canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',item.title+' historical observations, '+points[0][0]+' to '+points.at(-1)[0]+'. Move pointer or use left/right arrows to explore.');
    const job={canvas,points,item,tip,active:null,coords:[]};drawJobs.push(job);
    function select(e){if(!job.coords.length)return;const x=e.clientX-canvas.getBoundingClientRect().left;let best=0;job.coords.forEach((c,i)=>{if(Math.abs(c[0]-x)<Math.abs(job.coords[best][0]-x))best=i;});job.active=best;drawChart(job);}
    canvas.addEventListener('pointermove',select);canvas.addEventListener('pointerdown',select);
    canvas.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){job.active=null;drawChart(job);}});
    canvas.addEventListener('blur',()=>{job.active=null;drawChart(job);});
    canvas.addEventListener('keydown',e=>{
      if(e.key==='Escape'){job.active=null;drawChart(job);return;}
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();
      const next=(job.active??points.length-1)+(e.key==='ArrowLeft'?-1:1);
      job.active=Math.max(0,Math.min(points.length-1,next));drawChart(job);
    });
    return host;
  }
  function redraw(){drawJobs.forEach(drawChart);}
  const getSeries = key => snapshot?.series[key];
  const lastValue = key => getSeries(key)?.points.at(-1)?.[1];
  const asOf = key => ['nq','es'].includes(key)&&getSeries(key) ?
    ist(Date.parse(getSeries(key).as_of))+' · delayed' : getSeries(key) ? (getSeries(key).status === 'carried' ? 'retained · ' : '') + (getSeries(key).frequency === 'monthly' ? getSeries(key).as_of.slice(0,7) + ' (monthly)' : niceTime(getSeries(key).as_of)) : 'Unavailable';
  const latestDate = key => getSeries(key)?.points.at(-1)?.[0];
  const pct = (key, lookback) => {
    const s = getSeries(key);
    if (!s) return null;
    const p = lookback === '1D' ? s.points.at(-2) : period(s.points, lookback).base;
    return p && p[1] !== 0 ? (s.points.at(-1)[1] - p[1]) / p[1] * 100 : null;
  };
  const pctFmt = n => Number.isFinite(n) ? signed(n, 2) + '%' : 'n/a';
  const fmtRate = n => Number.isFinite(n) ? n.toFixed(2) + '%' : 'n/a';
  const bpFmt = n => Number.isFinite(n) ? signed(n, 0) + ' bp' : 'n/a';
  function sourceLink(parent, key, text = 'Source ↗') {
    const s = getSeries(key);
    if (!s) return;
    const a = add(parent, 'a', 'macro-global-link', text);
    a.href = sourceUrl(s); a.target = '_blank'; a.rel = 'noopener noreferrer';
  }
  function spreadHistory(a, b) {
    const left = getSeries(a), right = getSeries(b);
    if (!left || !right) return [];
    const m = new Map(right.points);
    return left.points.filter(p => m.has(p[0])).map(p => [p[0], (p[1] - m.get(p[0])) * 100]);
  }
  function correlation(a, b) {
    const s = getSeries(a), t = getSeries(b);
    if (!s || !t) return null;
    const today = new Date().toISOString().slice(0,10), map = new Map(t.points);
    const aligned = s.points.filter(([d]) => d < today && map.has(d)).map(([d,p]) => [p,map.get(d)]);
    const returns = aligned.slice(1).map(([x,y],i) => [x/aligned[i][0]-1,y/aligned[i][1]-1]).filter(pair => pair.every(Number.isFinite));
    const calc = list => {
      if (list.length < 60) return null;
      const mean = k => list.reduce((sum,row) => sum+row[k],0)/list.length;
      const x=mean(0), y=mean(1);
      const sx=list.reduce((sum,r)=>sum+(r[0]-x)**2,0), sy=list.reduce((sum,r)=>sum+(r[1]-y)**2,0);
      return sx && sy ? list.reduce((sum,r)=>sum+(r[0]-x)*(r[1]-y),0)/Math.sqrt(sx*sy) : null;
    };
    return { now: calc(returns.slice(-60)), prior: calc(returns.slice(-120,-60)) };
  }
  function nextMeeting(bank) {
    const today = new Date().toISOString().slice(0,10);
    const date = bank.dates.find(d => d >= today);
    return date ? { bank, date, days: Math.max(0,Math.round((Date.parse(date)-Date.parse(today))/86400000)) } : null;
  }
  const link=(parent,url,label)=>{const a=add(parent,'a','macro-global-link',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
  function renderGlobal() {
    const section=add(root,'section','macro-global');add(section,'h3','macro-section-title','Global central banks & yen carry');
    const cards=add(section,'div','macro-global-grid'),next=banks.map(nextMeeting).filter(Boolean);
    const policyCard=(title,value,subtitle,key,bank)=>{
      if(!getSeries(key)||value.includes('n/a')||value==='—')return;
      const card=add(cards,'article','macro-policy-card');add(card,'h4','',title);
      add(card,'strong','macro-policy-value',value);add(card,'p','',subtitle);
      const event=bank&&next.find(e=>e.bank.name===bank.name);
      if(event)add(card,'small','macro-policy-date','Next decision '+event.date);
      if(!bank){const hist=getSeries(key).points;makeChart(card,period(hist).history,byId[key],'macro-policy-chart');}
    };
    const lo=lastValue('fed_lo'),hi=lastValue('fed_hi'),real=lastValue('real10y');
    const fedKey=Number.isFinite(lo)&&Number.isFinite(hi)?'fed_hi':'effr';
    policyCard('Fed (FOMC)',fedKey==='fed_hi'?lo.toFixed(2)+'–'+hi.toFixed(2)+'%':fmtRate(lastValue('effr'))+' effective',
      'As of '+asOf(fedKey)+(Number.isFinite(real)?' · Real 10Y '+fmtRate(real):''),fedKey,banks[0]);
    const jp=spreadHistory('us10y','jgb10'),jpLast=jp.at(-1),jpBase=jp.length>=2?period(jp,'3M').base:null;
    policyCard('BOJ (Japan)',fmtRate(lastValue('boj_call'))+' call','As of '+asOf('boj_call')+(jpLast?' · US–JP 10Y '+bpFmt(jpLast[1]):''),'boj_call',banks[1]);
    const euro=lastValue('ecb10'),us=lastValue('us10y');
    policyCard('ECB (Europe)',fmtRate(lastValue('ecb_dep'))+' deposit','As of '+asOf('ecb_dep')+(Number.isFinite(euro)&&Number.isFinite(us)?' · US–EU 10Y '+bpFmt((us-euro)*100)+' (EU '+asOf('ecb10')+')':''),'ecb_dep',banks[2]);
    policyCard('China large caps',valueText(lastValue('fxi'),byId.fxi),'FXI ETF · '+asOf('fxi')+' · '+pctFmt(pct('fxi','1D'))+' 1D','fxi');
    const split=add(section,'div','macro-global-details');
    const detail=(parent,k,v)=>{const row=add(parent,'div','macro-metric-row');add(row,'span','',k);add(row,'strong','',v);};
    if(getSeries('usdjpy')){
      const carry=add(split,'article','macro-policy-card');add(carry,'h4','','Yen carry unwind monitor');
      const value=add(carry,'div','macro-carry-value');add(value,'strong','macro-policy-value',valueText(lastValue('usdjpy'),byId.usdjpy));
      const p1=pct('usdjpy','1D'),p7=pct('usdjpy','1W');add(value,'span','macro-carry-change','1D '+pctFmt(p1)+' · 1W '+pctFmt(p7));
      makeChart(carry,period(getSeries('usdjpy').points).history,byId.usdjpy,'macro-policy-chart');
      const corr=correlation('nq','usdjpy'),fmtCorr=x=>Number.isFinite(x)?signed(x,2):'—';
      if(jpLast)detail(carry,'US–Japan 10Y (matched date)',bpFmt(jpLast[1])+(jpBase?' · '+bpFmt(jpLast[1]-jpBase[1])+' / 3M':''));
      if(Number.isFinite(corr?.now))detail(carry,'NQ vs USD/JPY (60-day return corr.)',fmtCorr(corr.now)+' · prior '+fmtCorr(corr.prior));
      if(Number.isFinite(p1)&&Number.isFinite(p7))add(carry,'p','macro-global-note',(p1<=-1.5||p7<=-2.5?'Sharp yen appreciation threshold crossed':'No sharp yen appreciation threshold crossed')+' · Illustrative threshold, not proof of unwind.');
    }
    const cal=add(split,'article','macro-policy-card');add(cal,'h4','','Upcoming policy decisions');
    next.sort((a,b)=>a.date.localeCompare(b.date)).forEach(e=>{const row=add(cal,'div','macro-calendar-row'),inner=add(row,'div','');add(inner,'strong','',e.bank.name+' · '+e.date);add(inner,'p','',e.bank.note);add(row,'strong','',e.days+'d');});
    if(!next.length)add(cal,'p','','See official calendars in Data notes.');
    if(getSeries('eurusd'))detail(cal,'EUR/USD',valueText(lastValue('eurusd'),byId.eurusd)+' · '+pctFmt(pct('eurusd','1D')));
    if(getSeries('dxy'))detail(cal,'DXY',valueText(lastValue('dxy'),byId.dxy)+' · '+pctFmt(pct('dxy','1D')));
  }
  function renderStocks(){
    const available=stocks.filter(item=>getSeries(item.id));if(!available.length)return;
    const section=add(root,'section','macro-section macro-stocks');add(section,'h3','macro-section-title','Index leaders · top five by weight');
    add(section,'p','macro-stock-caption','Rank by published holdings (QQQ / S&P 500; dated in Data notes). Shared names shown once.');
    const grid=add(section,'div','macro-stock-grid');
    available.forEach(item=>{
      const s=getSeries(item.id),card=add(grid,'article','macro-card macro-stock-card');
      const head=add(card,'div','macro-card-header');add(head,'h4','',item.code);add(head,'span','macro-card-code',item.title);
      add(card,'div','macro-stock-ranks',[item.nq?'NDX #'+item.nq:null,item.es?'SPX #'+item.es:null].filter(Boolean).join(' · '));
      const v=add(card,'div','macro-value-row');add(v,'strong','macro-value',valueText(lastValue(item.id),item));
      const d=changeText(lastValue(item.id),s.points.at(-2)[1],item),delta=add(v,'span','macro-change','1D '+d.text);delta.dataset.direction=d.direction;
      const selected=period(s.points),change=changeText(lastValue(item.id),selected.base?.[1],item,true);
      const p=add(card,'div','macro-period-change',labels[range]+' '+change.text);p.dataset.direction=change.direction;
      add(card,'div','macro-observation',asOf(item.id));
      makeChart(card,selected.history,item);
    });
  }
  function renderNotes(){
    const notes=document.getElementById('macroDataNotesBody');if(!notes)return;
    notes.replaceChildren();
    add(notes,'p','','Market quotes are delayed or last available session observations; futures are Yahoo continuous front-month proxies. Cloudflare checks futures each minute and rotates other market quotes over five minutes. The independent collector targets 5-minute weekday checks; providers and scheduled runs may lag. Browser checks every 30 seconds. Official rates are daily / monthly, not tick data. Charts use dated daily observations; newest market quote may be intraday.');
    add(notes,'p','','The verified deployment snapshot starts the dashboard immediately; subsequent updates prefer the newest observation per instrument. Missing feeds retain their last dated value or are omitted. The China proxy is FXI, not a PBOC policy rate. BOJ is the actual overnight call rate; euro-area 10Y is monthly. Policy dates are tentative and were checked 29 Dec 2026.');
    const list=add(notes,'ul','macro-source-list');
    const links=new Map();
    Object.entries(snapshot?.series||{}).forEach(([key,s])=>{const url=sourceUrl(s);if(!links.has(url))links.set(url,[]);links.get(url).push(byId[key]?.title||key);});
    links.forEach((names,url)=>{const li=add(list,'li','');link(li,url,names.join(', '));});
    banks.forEach(b=>{const li=add(list,'li','');link(li,b.url,b.name+' policy calendar');});
    link(add(list,'li',''),'https://www.invesco.com/us/en/insights/nasdaq-100-reconstitution-2026.html','QQQ top holdings (14 Dec 2026)');
    link(add(list,'li',''),'https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-sp-500-etf-trust-spy','S&P 500 top holdings (24 Dec 2026)');
    link(add(list,'li',''),'https://github.com/Rahulfx802/nq-trading-academy/actions/workflows/update-macro.yml','Collector status / Run workflow');
  }

  function render(){
    if(resizeObserver)resizeObserver.disconnect();drawJobs=[];root.replaceChildren();
    if(!snapshot){add(root,'p','macro-loading','Loading available observations…');renderNotes();return;}
    document.dispatchEvent(new CustomEvent('nq:observations',{detail:snapshot}));
    groups.forEach(group=>{
      const cards=group.cards.filter(item=>getSeries(item.id));
      if(!cards.length)return;
      const section=add(root,'section','macro-section');add(section,'h3','macro-section-title',group.title);
      const grid=add(section,'div','macro-grid');grid.dataset.count=String(cards.length);
      cards.forEach(item=>{
        const s=getSeries(item.id),card=add(grid,'article','macro-card');card.dataset.state=s.status;
        card.style.setProperty('--macro-accent',item.color);
        const head=add(card,'div','macro-card-header');add(head,'h4','',item.title);add(head,'span','macro-card-code',item.code);
        const current=s.points.at(-1)[1],prev=s.points.at(-2)[1],selected=period(s.points);
        const row=add(card,'div','macro-value-row');add(row,'strong','macro-value',valueText(current,item));
        const change=changeText(current,prev,item),delta=add(row,'span','macro-change','1D '+change.text);delta.dataset.direction=change.direction;delta.title='Change from previous published observation';
        const pChange=changeText(current,selected.base?.[1],item,true),p=add(card,'div','macro-period-change',labels[range]+' '+pChange.text);p.dataset.direction=pChange.direction;
        p.title=selected.base?'Change since '+selected.base[0]:'Insufficient history for selected range';
        add(card,'div','macro-observation',asOf(item.id));
        makeChart(card,selected.history,item);
        const values=selected.history.map(x=>x[1]);add(card,'div','macro-range-caption',labels[range]+' range '+valueText(Math.min(...values),item)+' – '+valueText(Math.max(...values),item));
      });
    });
    renderStocks();renderGlobal();renderNotes();redraw();
    if(typeof ResizeObserver!=='undefined'){resizeObserver=new ResizeObserver(redraw);resizeObserver.observe(root);}
  }

  const allIds=[...items.map(i=>i.id),...stocks.map(i=>i.id),...extraIds];
  function combine(next){
    if(!snapshot){snapshot=next;return true;}
    const series={...snapshot.series};let changed=false;
    for(const [id,s] of Object.entries(next.series)){
      const old=series[id];
      const newer=!old||Date.parse(s.as_of)>Date.parse(old.as_of);
      const same=old&&Date.parse(s.as_of)===Date.parse(old.as_of);
      if(newer||(same&&(Date.parse(next.generated_at)>=Date.parse(snapshot.generated_at))&&(s.points.length>=old.points.length||s.status!==old.status))){
        if(!old||JSON.stringify(old)!==JSON.stringify(s)){series[id]=s;changed=true;}
      }
    }
    const newest=Date.parse(next.generated_at)>Date.parse(snapshot.generated_at)?next.generated_at:snapshot.generated_at;
    if(newest!==snapshot.generated_at)changed=true;
    snapshot={schema:1,generated_at:newest,series};return changed;
  }
  function readCache(){try{const saved=localStorage.getItem(CACHE_KEY);if(saved){snapshot=normalized(JSON.parse(saved));cached=true;}}catch(_){}}
  function persist(){try{localStorage.setItem(CACHE_KEY,JSON.stringify(snapshot));}catch(_){}}
  function showFreshness(){
    if(!snapshot){freshness.textContent='';return;}
    const age=(Date.now()-Date.parse(snapshot.generated_at))/60000,available=allIds.filter(id=>getSeries(id)).length;
    const carried=allIds.filter(id=>getSeries(id)?.status==='carried').length;
    freshness.textContent='Macro snapshot '+niceTime(snapshot.generated_at)+' · '+ available+'/'+allIds.length+' feeds'+(carried?' · '+carried+' retained':'')+(age>60||cached?' · Last available snapshot':'');
  }
  const marketSymbols={nq:'NQ=F',es:'ES=F',dxy:'DX-Y.NYB',usdjpy:'USDJPY=X',eurusd:'EURUSD=X',
    vix:'^VIX',vxn:'^VXN',move:'^MOVE',aapl:'AAPL',msft:'MSFT',nvda:'NVDA',amzn:'AMZN',mu:'MU',avgo:'AVGO',fxi:'FXI'};
  const marketIds=Object.keys(marketSymbols);
  const marketZone=id=>['nq','es'].includes(id)?'America/Chicago':
    ['usdjpy','eurusd'].includes(id)?'Europe/London':'America/New_York';
  const ist = ms => new Date(ms).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})+' IST';
  function applyQuote(row){
    if(!Object.hasOwn(marketSymbols,row.id)||!Number.isFinite(row.value)||row.value<=0||!Number.isSafeInteger(row.observed)||row.observed>Date.now()+60000)return false;
    const s=getSeries(row.id);
    if(!s||s.source!=='Yahoo Finance'||(s.symbol!==marketSymbols[row.id]&&!(row.id==='usdjpy'&&s.symbol==='JPY=X'))||Date.parse(s.as_of)>=row.observed)return false;
    const date=new Date(row.observed).toLocaleDateString('sv-SE',{timeZone:marketZone(row.id)});
    if(date<s.points.at(-1)[0])return false;
    const points=s.points.filter(p=>p[0]<date);
    points.push([date,row.value]);
    snapshot.series[row.id]={...s,points:points.slice(-500),as_of:new Date(row.observed).toISOString(),
      fetched_at:new Date(row.checked).toISOString(),source:'Yahoo Finance',status:'ok'};
    return true;
  }
  async function sync(manual=false){
    if(!visible()||busy)return;
    busy=true;lastChecked=Date.now();refresh.disabled=true;
    if(manual||!snapshot)status.textContent='Checking market and macro feeds…';
    const read=async(url,method='GET')=>{
      const r=await fetch(url,{method,cache:'no-store',signal:AbortSignal.timeout(12000)});
      if(!r.ok)throw Error('HTTP '+r.status);
      return r.json();
    };
    try{
      const quotes=read('/api/futures',manual?'POST':'GET').catch(()=>null);
      const macro=read(SNAPSHOT+'?t='+Date.now()).then(normalized).catch(()=>null);
      if(!snapshot||allIds.some(id=>!getSeries(id))){
        try{if(combine(normalized(await read(BOOTSTRAP))))render();}catch{}
      }
      const apply=rows=>{
        if(!Array.isArray(rows))return;
        let changed=false;
        for(const row of rows)changed=applyQuote(row)||changed;
        if(snapshot&&changed){persist();render();}
      };
      const rows=await quotes;
      apply(rows);
      const next=await macro;
      const macroChanged=next&&combine(next);
      if(!snapshot)throw Error('No history');
      if(macroChanged){persist();render();}
      if(Array.isArray(rows)&&next)apply(rows);
      cached=!next;
      const stale=['nq','es'].filter(id=>!(Date.parse(getSeries(id)?.as_of)>Date.now()-1200000));
      const failed=!Array.isArray(rows)||rows.length!==marketIds.length||rows.some(r=>r.error);
      status.textContent=[stale.length?'⚠ '+stale.join(' / ').toUpperCase()+' stale or market closed':'Market quotes checked · delayed quotes',
        failed?'Direct feed unavailable · using last available quotes':'',next?'':'Macro snapshot unavailable',ist(Date.now())].filter(Boolean).join(' · ');
    }catch(_){cached=!!snapshot;status.textContent='Refresh unavailable · check quote timestamps';}
    finally{busy=false;refresh.disabled=false;showFreshness();}
  }

  rangeButtons.forEach(button => button.addEventListener('click', () => {
    if(range===button.dataset.macroRange)return;
    range = button.dataset.macroRange;
    rangeButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    render();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      drawJobs.forEach(({canvas})=>canvas.animate?.([{opacity:.4,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'}));
  }));
  refresh.addEventListener('click', () => sync(true));
  document.addEventListener('nq:page', e => {
    if (e.detail === 'monitor') {
      redraw();
      if (Date.now() - lastChecked >= POLL_MS) sync();
    }
  });
  document.addEventListener('visibilitychange', () => { if (visible() && Date.now() - lastChecked >= POLL_MS) sync(); });
  setInterval(() => { if (visible()) sync(); }, POLL_MS);
  readCache(); render(); showFreshness(); sync();
})();
