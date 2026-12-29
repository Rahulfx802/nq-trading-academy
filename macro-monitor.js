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
    { title: 'Treasury & policy rates', cards: [
      { id: 'us2y', title: 'US 2Y yield', code: 'US02Y', unit: 'rate', color: '#60a5fa', description: 'Short-term Treasury yield; sensitive to Fed expectations.' },
      { id: 'us10y', title: 'US 10Y yield', code: 'US10Y', unit: 'rate', color: '#38bdf8', description: 'Long-term borrowing costs and equity discount rates.' },
      { id: 'spread', title: '10Y − 2Y spread', code: '2s10s', unit: 'spread', color: '#2dd4bf', description: 'Positive is upward-sloping; negative means inversion.' },
      { id: 'effr', title: 'Effective Fed funds', code: 'EFFR', unit: 'rate', color: '#a78bfa', description: 'Actual overnight federal funds rate, not the target range.' }
    ] },
    { title: 'Dollar & equity volatility', cards: [
      { id: 'dxy', title: 'US Dollar Index', code: 'DXY', unit: 'percent', color: '#eab54e', description: 'US dollar strength against a basket of major currencies.' },
      { id: 'usdjpy', title: 'USD / JPY', code: 'USDJPY', unit: 'percent', color: '#34d399', description: 'Yen per US dollar; context for FX and carry-trade moves.' },
      { id: 'vix', title: 'S&P 500 volatility', code: 'VIX', unit: 'points', color: '#c084fc', description: '30-day implied volatility from S&P 500 index options.' },
      { id: 'vxn', title: 'Nasdaq-100 volatility', code: 'VXN', unit: 'points', color: '#f78c74', description: '30-day implied volatility from Nasdaq-100 index options.' }
    ] }
  ];
  const items = groups.flatMap(g => g.cards);
  const rangeButtons = [...document.querySelectorAll('[data-macro-range]')];
  const ranges = { '1M': 31, '3M': 93, '12M': 365 };
  const labels = { '1M': '1M', '3M': '3M', '12M': '1Y' };
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  const validSources = new Set(['US Treasury', 'New York Fed', 'FRED', 'Yahoo Finance']);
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
    return v.toFixed(2);
  }
  function changeText(current, prior, item) {
    let d = current - prior, unit = ' pts', digits = 2;
    if (item.unit === 'rate' || item.unit === 'spread') { d *= 100; unit = ' bp'; digits = 0; }
    else if (item.unit === 'percent') {
      if (!prior) return { text: '—', direction: 'flat' };
      d = d / prior * 100; unit = '%'; digits = 2;
    }
    const rounded = Math.round(d * 10 ** digits) / 10 ** digits;
    return { text: signed(rounded, digits) + unit, direction: rounded > 0 ? 'up' : rounded < 0 ? 'down' : 'flat' };
  }

  function normalized(raw) {
    if (!raw || raw.schema !== 1 || !Number.isFinite(Date.parse(raw.generated_at)) || !raw.series || typeof raw.series !== 'object') throw Error('Invalid snapshot');
    const series = {};
    for (const item of items) {
      const s = raw.series[item.id];
      if (!s || !validSources.has(s.source) || typeof s.symbol !== 'string' ||
          !Array.isArray(s.points) || !Number.isFinite(Date.parse(s.as_of))) continue;
      const map = new Map();
      for (const p of s.points.slice(-500)) {
        if (Array.isArray(p) && typeof p[0] === 'string' && datePattern.test(p[0]) &&
            Number.isFinite(Date.parse(p[0])) && Number.isFinite(p[1])) map.set(p[0], p[1]);
      }
      const points = [...map].sort((a, b) => a[0].localeCompare(b[0]));
      if (points.length < 2) continue;
      series[item.id] = { source: s.source, symbol: s.symbol, frequency: s.frequency === 'market' ? 'market' : 'daily',
        as_of: s.as_of, status: s.status === 'carried' ? 'carried' : 'ok', points };
    }
    if (!Object.keys(series).length) throw Error('No valid market observations');
    return { schema: 1, generated_at: raw.generated_at, series };
  }

  function sourceUrl(s) {
    if (s.source === 'US Treasury') return 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve';
    if (s.source === 'New York Fed') return 'https://www.newyorkfed.org/markets/reference-rates/effr';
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
  function historyFor(points) {
    const end = Date.parse(points.at(-1)[0]);
    const selected = points.filter(p => Date.parse(p[0]) >= end - ranges[range] * 86400000);
    return selected.length >= 2 ? selected : points.slice(-2);
  }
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
  function render() {
    if (resizeObserver) resizeObserver.disconnect();
    drawJobs = [];
    root.replaceChildren();
    groups.forEach(group => {
      const section = add(root, 'section', 'macro-section');
      add(section, 'h3', 'macro-section-title', group.title);
      const grid = add(section, 'div', 'macro-grid');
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
        const delta = add(valueRow, 'span', 'macro-change', change.text);
        delta.dataset.direction = change.direction;
        delta.title = 'Change from previous daily observation (not a trading signal)';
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
    const available = Object.keys(snapshot.series).length;
    const carried = Object.values(snapshot.series).filter(s => s.status === 'carried').length;
    freshness.textContent = 'Collected ' + niceTime(snapshot.generated_at) + ' · ' + available + '/8 available' +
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
