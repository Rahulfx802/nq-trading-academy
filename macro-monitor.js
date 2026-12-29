/* Independent Home monitor. No changes to the academy's learning state. */
(() => {
  const home = document.getElementById('page-home');
  const root = document.getElementById('macroCards');
  const status = document.getElementById('macroStatus');
  const refresh = document.getElementById('macroRefresh');
  if (!home || !root || !status || !refresh) return;

  const groups = [
    { title: 'Treasury & policy rates', cards: [
      { title: 'US 2Y yield', code: 'US02Y', symbol: 'TVC:US02Y', source: 'Treasury yield', color: '#60a5fa', description: 'Short-term rates reflect shifts in expectations for Fed policy.' },
      { title: 'US 10Y yield', code: 'US10Y', symbol: 'TVC:US10Y', source: 'Treasury yield', color: '#38bdf8', description: 'Longer-term borrowing costs and the discount rate used in equity valuation.' },
      { title: '10Y − 2Y spread', code: 'T10Y2Y', symbol: 'FRED:T10Y2Y', source: 'FRED · Daily', color: '#2dd4bf', description: 'Yield-curve slope in percentage points; a negative reading means inversion.' },
      { title: 'Effective Fed funds', code: 'DFF', symbol: 'FRED:DFF', source: 'FRED · Daily', color: '#a78bfa', description: 'Actual overnight federal funds rate, not the Fed target range.' }
    ] },
    { title: 'Dollar & equity volatility', cards: [
      { title: 'US Dollar Index', code: 'DXY', symbol: 'TVC:DXY', source: 'Dollar index', color: '#eab54e', description: 'Dollar strength against a basket of major currencies; useful cross-market context.' },
      { title: 'USD / JPY', code: 'USDJPY', symbol: 'FX:USDJPY', source: 'FX quote', color: '#34d399', description: 'Yen exchange rate; sharp moves can accompany changes in carry-trade appetite.' },
      { title: 'S&P 500 volatility', code: 'VIX', symbol: 'CBOE:VIX', source: 'Cboe VIX', color: '#c084fc', description: '30-day implied volatility from S&P 500 index options.' },
      { title: 'Nasdaq-100 volatility', code: 'VXN', symbol: 'CBOE:VXN', source: 'Cboe VXN', color: '#f78c74', description: '30-day implied volatility from Nasdaq-100 options, especially relevant to NQ.' }
    ] }
  ];
  const rangeButtons = [...document.querySelectorAll('[data-macro-range]')];
  let range = '3M', signature = '', generation = 0, pending = 0, failed = 0;
  const tvUrl = s => 'https://www.tradingview.com/symbols/' + s.replace(':', '-') + '/';
  const tone = () => document.body.dataset.theme === 'light' ? 'light' : 'dark';
  const visible = () => home.classList.contains('active');
  const rgba = (hex, alpha) => 'rgba(' + [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(', ') + ', ' + alpha + ')';

  function add(parent, tag, cls, content) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content !== undefined) node.textContent = content;
    parent.appendChild(node);
    return node;
  }

  function loadWidget(host, item, mode, renderId) {
    const holder = add(host, 'div', 'tradingview-widget-container');
    const chart = add(holder, 'div', 'tradingview-widget-container__widget');
    const attribution = add(holder, 'div', 'tradingview-widget-copyright');
    const credit = add(attribution, 'a', '', 'TradingView chart ↗');
    credit.href = tvUrl(item.symbol); credit.target = '_blank'; credit.rel = 'noopener noreferrer';
    const waiting = add(chart, 'div', 'macro-pending', 'Loading chart…');
    let finished = false;
    let timer;
    const observer = new MutationObserver(() => {
      const frame = chart.querySelector('iframe');
      if (frame) {
        frame.title = item.title + ' market chart';
        waiting.remove();
        // A frame existing is not proof that a quote is available.
        settle(false);
      }
    });
    function settle(error) {
      if (finished) return;
      finished = true;
      observer.disconnect();
      clearTimeout(timer);
      if (error && host.isConnected) {
        chart.replaceChildren();
        add(chart, 'div', 'macro-pending', 'Chart unavailable. Open the source below.');
      }
      if (renderId !== generation) return;
      pending--;
      if (error) failed++;
      status.textContent = pending ? 'Loading market charts…' :
        failed ? failed + ' chart' + (failed === 1 ? '' : 's') + ' could not load. Source links remain available.' :
        'Charts embedded · provider data and dates';
    }
    observer.observe(chart, { childList: true, subtree: true });
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
    script.async = true;
    script.textContent = JSON.stringify({
      symbol: item.symbol, width: '100%', height: '154', locale: 'en',
      dateRange: range, colorTheme: mode, isTransparent: true,
      autosize: false, chartOnly: false, noTimeScale: false,
      trendLineColor: item.color,
      underLineColor: rgba(item.color, 0.15), underLineBottomColor: rgba(item.color, 0),
      largeChartUrl: tvUrl(item.symbol)
    });
    script.onerror = () => settle(true);
    timer = setTimeout(() => settle(!chart.querySelector('iframe')), 18000);
    holder.appendChild(script);
  }

  function render(force = false) {
    if (!visible()) return;
    const mode = tone();
    const next = mode + ':' + range;
    if (!force && signature === next) return;
    signature = next;
    const renderId = ++generation;
    pending = groups.reduce((n, g) => n + g.cards.length, 0);
    failed = 0;
    status.textContent = 'Loading market charts…';
    root.replaceChildren();
    groups.forEach(group => {
      const section = add(root, 'section', 'macro-section');
      add(section, 'h3', 'macro-section-title', group.title);
      const grid = add(section, 'div', 'macro-grid');
      group.cards.forEach(item => {
        const card = add(grid, 'article', 'macro-card');
        card.style.setProperty('--macro-accent', item.color);
        const head = add(card, 'div', 'macro-card-header');
        add(head, 'h4', '', item.title);
        add(head, 'span', 'macro-card-code', item.code);
        const host = add(card, 'div', 'macro-chart');
        add(card, 'p', 'macro-card-description', item.description);
        const footer = add(card, 'div', 'macro-card-footer');
        add(footer, 'span', '', item.source);
        const link = add(footer, 'a', '', 'Source ↗');
        link.href = tvUrl(item.symbol); link.target = '_blank'; link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', 'Open ' + item.title + ' at TradingView');
        loadWidget(host, item, mode, renderId);
      });
    });
  }
  rangeButtons.forEach(button => button.addEventListener('click', () => {
    range = button.dataset.macroRange;
    rangeButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    render();
  }));
  refresh.addEventListener('click', () => render(true));
  document.addEventListener('nq:page', e => { if (e.detail === 'home') render(); });
  new MutationObserver(() => render()).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
  render();
})();
