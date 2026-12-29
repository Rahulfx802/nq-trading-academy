/* Native macro monitor. Only reads a small, public, independently collected JSON snapshot.
 * No embeds, external chart library, client-side API credentials, or learning-state changes. */
(() => {
  const home = document.getElementById('page-home');
  const root = document.getElementById('macroCards');
  const status = document.getElementById('macroStatus');
  const freshness = document.getElementById('macroFreshness');
  const refresh = document.getElementById('macroRefresh');
  if (!home || !root || !status || !freshness || !refresh) return;

  const SNAPSHOT = 'https://raw.githubusercontent.com/Rahulfx802/nq-trading-academy/macro-data/macro-snapshot.json';
  const CACHE_KEY = 'nq_macro_snapshot_v1';
  const POLL_MS = 30000;
  const groups = [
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
    { title: 'Commodities & global growth', cards: [
      { id: 'wti', title: 'WTI crude futures', code: 'CL', unit: 'dollar', color: '#e69b54', description: 'Oil price per barrel; front-month proxy.' },
      { id: 'gold', title: 'Gold futures', code: 'GC', unit: 'dollar', color: '#e4bf45', description: 'COMEX gold per troy oz; not spot.' },
      { id: 'copper', title: 'Copper futures', code: 'HG', unit: 'dollar', color: '#d98371', description: 'COMEX copper per pound; growth context.' },
      { id: 'fxi', title: 'China large-cap ETF', code: 'FXI', unit: 'dollar', color: '#82cb81', description: 'China equity proxy, not a policy rate.' }
    ] }
  ];
  const items = groups.flatMap(g => g.cards);
  const extraIds = ['fed_lo','fed_hi','boj_call','jgb10','ecb_dep','ecb10','nq'];
  const byId = Object.fromEntries(items.map(item => [item.id,item]));
  // Official published meeting dates, checked 29 Dec 2026. October 2027 Fed strategy-only meeting is excluded.
  const banks = [
    { name: 'Fed (FOMC)', url: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm', note: 'Decision 2:00 pm ET', dates: ['2027-01-27','2027-03-17','2027-04-28','2027-06-09','2027-07-28','2027-09-15','2027-11-17','2028-01-26'] },
    { name: 'BOJ (Japan)', url: 'https://www.boj.or.jp/en/mopo/mpmsche_minu/', note: 'Meeting end · release time varies', dates: ['2027-01-22','2027-03-18','2027-04-28','2027-06-11','2027-07-22','2027-09-22','2027-10-29','2027-12-17'] },
    { name: 'ECB (Europe)', url: 'https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html', note: 'Policy decision and press conference', dates: ['2027-02-04','2027-03-18','2027-04-29','2027-06-10','2027-07-22','2027-09-09','2027-10-28','2027-12-16','2028-02-03'] }
  ];
  const rangeButtons = [...document.querySelectorAll('[data-macro-range]')];
  const ranges = { '1W': 7, '1M': 30, '3M': 90, '12M': 365 };
  const labels = { '1W': '1W', '1M': '1M', '3M': '3M', '12M': '1Y' };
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
    if (item.unit === 'dollar') return '$' + v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
    return v.toFixed(2);
  }
  function changeText(current, prior, item, includePrice = false) {
    if (!Number.isFinite(current) || !Number.isFinite(prior)) return { text: 'n/a', direction: 'flat' };
    const diff = current - prior;
    let d = diff, unit = ' pts', digits = 2, prefix = '';
    if (item.unit === 'rate' || item.unit === 'spread') { d *= 100; unit = ' bp'; digits = 0; }
    else if (['percent','fx4','dollar'].includes(item.unit)) {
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
    for (const id of [...items.map(item => item.id), ...extraIds]) {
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
        as_of: s.as_of, status: s.status === 'carried' ? 'carried' : 'ok', points };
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
    const end = Date.parse(points.at(-1)[0]), cutoff = end - ranges[key] * 86400000;
    let start = points.length - 1; while (start >= 0 && Date.parse(points[start][0]) > cutoff) start--;
    const sufficient = start >= 0 || Date.parse(points[0][0]) - cutoff <= 7 * 86400000;
    if (start < 0) start = 0;
    const history = points.slice(start);
    return { history: history.length >= 2 ? history : points.slice(-2), base: sufficient ? points[start] : null };
  }
  const historyFor = points => period(points).history;
  function sparkline(canvas, points, color) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.round(rect.width), h = Math.round(rect.height);
    if (w < 4 || h < 4) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * ratio; canvas.height = h * ratio;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    const values = points.map(p => p[1]), low = Math.min(...values), high = Math.max(...values);
    const first = Date.parse(points[0][0]), last = Date.parse(points.at(-1)[0]);
    const coords = points.map(([d, v]) => [3 + (Date.parse(d) - first) / (last - first || 1) * (w - 6),
      high === low ? h / 2 : 5 + (high - v) / (high - low) * (h - 10)]);
    const trace = () => {
      ctx.beginPath(); coords.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    };
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, color + '30'); grad.addColorStop(1, color + '00');
    trace(); ctx.lineTo(coords.at(-1)[0], h); ctx.lineTo(coords[0][0], h); ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    trace(); ctx.strokeStyle = color; ctx.lineWidth = 1.7; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
    const [x, y] = coords.at(-1);
    ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
  }
  function redraw() { drawJobs.forEach(job => sparkline(job.canvas, job.points, job.color)); }
  const getSeries = key => snapshot?.series[key];
  const lastValue = key => getSeries(key)?.points.at(-1)?.[1];
  const asOf = key => getSeries(key) ? (getSeries(key).status === 'carried' ? 'retained · ' : '') + (getSeries(key).frequency === 'monthly' ? getSeries(key).as_of.slice(0,7) + ' (monthly)' : niceTime(getSeries(key).as_of)) : 'Unavailable';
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
  function renderGlobal() {
    const section = add(root, 'section', 'macro-global');
    add(section, 'h3', 'macro-section-title', 'Global central banks & yen carry');
    const cards = add(section,'div','macro-global-grid');
    const next = banks.map(nextMeeting).filter(Boolean);
    function policyCard(title,value,subtitle,source,bank) {
      const card = add(cards,'article','macro-policy-card');
      add(card,'h4','',title); add(card,'strong','macro-policy-value',value);
      add(card,'p','',subtitle);
      const row = add(card,'div','macro-policy-foot');
      sourceLink(row,source);
      if (bank) {
        const event = next.find(e => e.bank.name === bank.name);
        const a = add(row,'a','macro-global-link',event ? 'Next ' + event.date + ' ↗' : 'Calendar ↗');
        a.href=bank.url; a.target='_blank'; a.rel='noopener noreferrer';
      }
    }
    const lo=lastValue('fed_lo'),hi=lastValue('fed_hi'), real=lastValue('real10y');
    policyCard('Fed (FOMC)', Number.isFinite(lo)&&Number.isFinite(hi) ? lo.toFixed(2)+'–'+hi.toFixed(2)+'%' : fmtRate(lastValue('effr'))+' effective',
      'Target as of '+asOf('fed_hi')+' · Real 10Y '+fmtRate(real), 'fed_hi',banks[0]);
    const jp=spreadHistory('us10y','jgb10');
    const jpLast=jp.at(-1), jpBase=jp.length>=2?period(jp,'3M').base:null;
    policyCard('BOJ (Japan)',fmtRate(lastValue('boj_call'))+' call rate','As of '+asOf('boj_call')+' · US–JP 10Y '+bpFmt(jpLast?.[1]),'boj_call',banks[1]);
    const euro=lastValue('ecb10'),us=lastValue('us10y');
    policyCard('ECB (Europe)',fmtRate(lastValue('ecb_dep'))+' deposit','Last change '+asOf('ecb_dep')+' · US–EU 10Y '+bpFmt(Number.isFinite(euro)&&Number.isFinite(us)?(us-euro)*100:null)+' (US '+asOf('us10y')+'; EU '+asOf('ecb10')+')','ecb_dep',banks[2]);
    policyCard('China / commodities',valueText(lastValue('copper'),byId.copper)+' copper','FXI '+valueText(lastValue('fxi'),byId.fxi)+' ('+pctFmt(pct('fxi','1W'))+' 1W) · proxies, not PBOC policy','copper');
    const split=add(section,'div','macro-global-details');
    const carry=add(split,'article','macro-policy-card');
    add(carry,'h4','','Yen carry unwind monitor');
    const value=add(carry,'div','macro-carry-value');
    add(value,'strong','macro-policy-value',valueText(lastValue('usdjpy'),byId.usdjpy));
    const p1=pct('usdjpy','1D'),p7=pct('usdjpy','1W');
    add(value,'span','macro-carry-change','1D '+pctFmt(p1)+'  ·  1W '+pctFmt(p7));
    const hist=getSeries('usdjpy')?.points;
    if(hist){
      const canvas=add(carry,'canvas','macro-carry-chart');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','USD/JPY one month trend');
      drawJobs.push({canvas,points:period(hist,'1M').history,color:byId.usdjpy.color});
    }
    const corr=correlation('nq','usdjpy');
    const fmtCorr=x=>Number.isFinite(x)?signed(x,2):'n/a';
    const detail=(parent,k,v)=>{const row=add(parent,'div','macro-metric-row');add(row,'span','',k);add(row,'strong','',v);};
    detail(carry,'US–Japan 10Y (matched date)',bpFmt(jpLast?.[1])+(jpBase?' · '+bpFmt(jpLast[1]-jpBase[1])+' / 3M':''));
    detail(carry,'NQ returns vs USD/JPY (60 common days)',fmtCorr(corr?.now)+' · prior '+fmtCorr(corr?.prior));
    const watch=Number.isFinite(p1)&&Number.isFinite(p7)?(p1<=-1.5||p7<=-2.5?'Sharp yen appreciation threshold crossed':'No sharp yen appreciation threshold crossed'):'Insufficient FX history';
    add(carry,'p','macro-global-note',watch+'. Illustrative checks: USD/JPY ≤ −1.5% day or ≤ −2.5% week. FX alone cannot confirm an unwind.');
    sourceLink(carry,'jgb10','Japan yield source ↗');
    const cal=add(split,'article','macro-policy-card');
    add(cal,'h4','','Upcoming policy decisions');
    next.sort((a,b)=>a.date.localeCompare(b.date)).forEach(e=>{
      const row=add(cal,'div','macro-calendar-row'),inner=add(row,'div','');
      const a=add(inner,'a','macro-global-link',e.bank.name+' · '+e.date);a.href=e.bank.url;a.target='_blank';a.rel='noopener noreferrer';
      add(inner,'p','',e.bank.note);add(row,'strong','',e.days+'d');
    });
    if(!next.length) add(cal,'p','','Check official calendars for updated meeting dates.');
    add(cal,'p','macro-global-note','Published dates checked 29 Dec 2026; tentative and in the bank’s local calendar. Use source calendars to verify changes.');
    detail(cal,'EUR/USD',valueText(lastValue('eurusd'),byId.eurusd)+' · '+pctFmt(pct('eurusd','1D')));
    detail(cal,'DXY',valueText(lastValue('dxy'),byId.dxy)+' · '+pctFmt(pct('dxy','1D')));
  }

  function render() {
    if (resizeObserver) resizeObserver.disconnect();
    drawJobs = [];
    root.replaceChildren();
    groups.forEach(group => {
      const section = add(root, 'section', 'macro-section');
      add(section, 'h3', 'macro-section-title', group.title);
      const grid = add(section, 'div', 'macro-grid');
      grid.dataset.count = String(group.cards.length);
      group.cards.forEach(item => {
        const s = snapshot?.series[item.id];
        const card = add(grid, 'article', 'macro-card');
        card.style.setProperty('--macro-accent', item.color);
        card.dataset.state = s?.status || 'unavailable';
        const head = add(card, 'div', 'macro-card-header');
        add(head, 'h4', '', item.title);
        add(head, 'span', 'macro-card-code', item.code);
        const valueRow = add(card, 'div', 'macro-value-row');
        const last = s?.points.at(-1)?.[1], prior = s?.points.at(-2)?.[1];
        add(valueRow, 'strong', 'macro-value', valueText(last, item));
        const change = s ? changeText(last, prior, item) : { text: '—', direction: 'flat' };
        const delta = add(valueRow, 'span', 'macro-change', '1D ' + change.text);
        delta.dataset.direction = change.direction;
        delta.title = 'Change from previous daily observation (not a trading signal)';
        const selected = s ? period(s.points) : null;
        const pChange = selected?.base ? changeText(last, selected.base[1], item, true) : { text: 'n/a', direction: 'flat' };
        const rangeDelta = add(card, 'div', 'macro-period-change', labels[range] + ' ' + pChange.text);
        rangeDelta.dataset.direction = pChange.direction;
        rangeDelta.title = selected?.base ? 'Change since ' + selected.base[0] + ' (latest observation ' + s.points.at(-1)[0] + ')' : 'Insufficient history';
        add(card, 'div', 'macro-observation', s ?
          (s.status === 'carried' ? 'Retained · ' : '') + 'As of ' + niceTime(s.as_of) :
          snapshot ? 'Source unavailable' : 'Awaiting data');
        const host = add(card, 'div', 'macro-chart');
        if (s) {
          const points = historyFor(s.points), values = points.map(p => p[1]);
          const canvas = add(host, 'canvas', '');
          canvas.setAttribute('role', 'img');
          canvas.setAttribute('aria-label', item.title + ' history from ' + points[0][0] + ' to ' + points.at(-1)[0]);
          canvas.title = points[0][0] + ' → ' + points.at(-1)[0];
          drawJobs.push({ canvas, points, color: item.color });
          add(card, 'div', 'macro-range-caption', labels[range] + ' range: ' + valueText(Math.min(...values), item) + ' – ' + valueText(Math.max(...values), item));
        } else {
          add(host, 'div', 'macro-pending', 'No history available');
          add(card, 'div', 'macro-range-caption', '—');
        }
        add(card, 'p', 'macro-card-description', item.description);
        const footer = add(card, 'div', 'macro-card-footer');
        add(footer, 'span', '', s ? s.source + (s.frequency === 'daily' ? ' · Daily' : ' · Market') : 'No source data');
        if (s) {
          const link = add(footer, 'a', '', 'Source ↗');
          link.href = sourceUrl(s); link.target = '_blank'; link.rel = 'noopener noreferrer';
          link.setAttribute('aria-label', 'Open source for ' + item.title);
        }
      });
    });
    renderGlobal();
    redraw();
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(redraw); resizeObserver.observe(root);
    }
  }

  function readCache() {
    try {
      const saved = localStorage.getItem(CACHE_KEY);
      if (saved) { snapshot = normalized(JSON.parse(saved)); cached = true; }
    } catch (_) {}
  }
  function showFreshness() {
    if (!snapshot) { freshness.textContent = ''; return; }
    const age = (Date.now() - Date.parse(snapshot.generated_at)) / 60000;
    const available = items.filter(i => snapshot.series[i.id]).length;
    const carried = items.filter(i => snapshot.series[i.id]?.status === 'carried').length;
    freshness.textContent = 'Collected ' + niceTime(snapshot.generated_at) + ' · ' + available + '/' + items.length + ' market cards' +
      (carried ? ' · ' + carried + ' retained' : '') + (age > 60 || cached ? ' · Snapshot may be stale' : '');
  }

  async function sync(manual = false) {
    if (!visible() || busy) return;
    busy = true;
    lastChecked = Date.now();
    refresh.disabled = true;
    if (manual || !snapshot) status.textContent = 'Checking latest snapshot…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(SNAPSHOT + '?t=' + Date.now(), { cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw Error('HTTP ' + response.status);
      const next = normalized(await response.json());
      const changed = !snapshot || Date.parse(next.generated_at) > Date.parse(snapshot.generated_at);
      if (changed || !snapshot) {
        snapshot = next;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot)); } catch (_) {}
        render();
      }
      cached = false;
      status.textContent = (changed ? 'Updated' : 'Latest snapshot checked') + ' · ' + niceTime(new Date().toISOString());
    } catch (_) {
      status.textContent = snapshot ? 'Refresh unavailable · showing last saved snapshot' : 'Data not available yet · try Refresh or Run collector';
      cached = !!snapshot;
    } finally {
      clearTimeout(timeout);
      busy = false;
      refresh.disabled = false;
      showFreshness();
    }
  }

  rangeButtons.forEach(button => button.addEventListener('click', () => {
    range = button.dataset.macroRange;
    rangeButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    render();
  }));
  refresh.addEventListener('click', () => sync(true));
  document.addEventListener('nq:page', e => {
    if (e.detail === 'home') {
      redraw();
      if (Date.now() - lastChecked >= POLL_MS) sync();
    }
  });
  document.addEventListener('visibilitychange', () => { if (visible() && Date.now() - lastChecked >= POLL_MS) sync(); });
  setInterval(() => { if (visible()) sync(); }, POLL_MS);
  readCache(); render(); showFreshness(); sync();
})();
