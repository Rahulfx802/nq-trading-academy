(() => {
  'use strict';
  const $ = (id) => document.getElementById(id),
    R = ResearchMath,
    books = SkewBooks,
    days = SkewSessions;
  const esc = (s) =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const fmt = (n, d = 1) => (n == null ? '—' : Number(n).toFixed(d));
  const btn = (action, label, strong = false) =>
    `<button type="button" class="btn ${strong ? 'solid' : ''}" data-study="${action}">${esc(label)}</button>`;
  const opt = (xs, current) =>
    xs.map((v) => `<option ${v === current ? 'selected' : ''}>${esc(v)}</option>`).join('');
  const text = (label, name, value = '', limit = 500, required = true) =>
    `<label>${label}<textarea name="${name}" rows="3" maxlength="${limit}" ${required ? 'required minlength="8"' : ''}>${esc(value)}</textarea></label>`;
  const field = (label, name, value = '', limit = 100) =>
    `<label>${label}<input name="${name}" required maxlength="${limit}" value="${esc(value)}"></label>`;
  const submit = (label) => `<button class="btn solid" type="submit">${label}</button>`;
  const root = $('page-research'),
    host = $('study-work');
  const titles = {
    shelf: 'Book library',
    cases: 'Blind replay',
    tape: 'Intraday',
    journal: 'Research notebook',
    score: 'Calibration',
    projects: 'Field studies',
  };
  const data = window.skewWork.read();
  const db = { library: {}, sessions: {}, research: [], tape: [], challenges: {}, ...data };
  let tab = new URLSearchParams(location.search).get('study') === 'intraday' ? 'tape' : 'shelf',
    category = 'All topics',
    query = '',
    selection = 0,
    filter = 'All sessions',
    reg = 'All regimes',
    chosen = null,
    edit = -1,
    clip = null,
    cursor = 4,
    notice = '',
    draft = null;
  function persist(k, value) {
    const next = { ...db, [k]: value };
    if (!window.skewWork.write(next)) {
      alert(
        'This change could not be saved. Export a copy before adding more. Your existing work is unchanged.',
      );
      return false;
    }
    db[k] = value;
    return true;
  }
  const topics = (ids) =>
    ids
      .split(' ')
      .map((id) => {
        const m = NQ.MODS.find((x) => x.id === id);
        return m ? btn('read:' + id, m.step + ' · ' + m.short) : '';
      })
      .join('');
  function draw() {
    if (tab === 'tape' && !clip && !archive.loading && !archive.error) return loadHistory();
    $('study-tabs').innerHTML = Object.entries(titles)
      .map(([k, v]) => btn('tab:' + k, v, k === tab))
      .join('');
    $('study-notice').textContent = notice;
    notice = '';
    tapeObserver?.disconnect();
    studio?.destroy();
    studio = null;
    host.classList.toggle('nq-active', tab === 'tape' && !!clip?.historical);
    if (tab !== 'tape') host.classList.remove('nqr-wide');
    host.innerHTML = { shelf, cases, tape, journal, score, projects }[tab]();
    if (tab === 'shelf') list();
    if (tab === 'tape' && clip) clip.historical ? mountStudio() : mountTape();
  }
  function open(k) {
    tab = k;
    if (!root.classList.contains('active')) NQ.goTo('research');
    else draw();
  }
  function shelf() {
    const [cat, title, author, month, ids, chapter, prompt, link] = books[selection];
    const record = db.library[title] || {},
      history = record.notes || [];
    return `<div class="study-pair"><article class="card"><h3>Reading list · ${books.length} works</h3>
   <p class="muted">A ten-month path, specialist references and a paper. Track your own copies and chapter notes.</p>
   <label>Find title or author<input id="book-query" type="search" value="${esc(query)}" placeholder="Try Harris or volatility"></label><label>Browse<select id="book-category">${opt(['All topics', 'Ten-month path', 'Reading', 'Finished', ...new Set(books.map((b) => b[0]))], category)}</select></label><div id="book-list"></div></article>
   <article id="book-detail" class="card"><span class="eyebrow">${cat} · ${month ? 'Month ' + month : 'Reference'}</span><h2>${esc(title)}</h2><p>${esc(author)}</p>
   <a href="${link || 'https://search.worldcat.org/search?q=' + encodeURIComponent(title + ' ' + author.split(' &')[0])}" target="_blank" rel="noopener noreferrer">${link ? 'Open free resource' : 'Find a copy on WorldCat'} ↗</a>
   <aside><strong>${esc(chapter)}</strong><p>${esc(prompt)}</p></aside><div class="desk-tabs">${topics(ids)}</div>
   <form id="book-note"><label>Reading status<select name="stage">${opt(['To read', 'Reading', 'Finished'], record.stage || 'To read')}</select></label>
   <label>Chapter or pages<input name="chapter" maxlength="72" placeholder="Chapter number in your edition"></label>
   ${text('Example, misconception or open question', 'note', '', 650, false)}${submit('Save reading progress')}</form>
   ${history.map((x) => `<details><summary>${esc(x.chapter)} · ${esc(x.date)}</summary><p>${esc(x.note)}</p></details>`).join('')}
   <div class="desk-tabs">${btn('investigate', 'Test this idea')}</div>
   <details><summary>Research sources</summary>${sources()}</details></article></div>`;
  }
  function sources() {
    return [
      ['FRED', 'https://fred.stlouisfed.org/'],
      ['ALFRED · data vintages', 'https://alfred.stlouisfed.org/'],
      ['BIS Quarterly Review', 'https://www.bis.org/publ/qtrpdf/index.htm'],
      ['Federal Reserve research', 'https://www.federalreserve.gov/econres.htm'],
      [
        'New York Fed · reference rates',
        'https://www.newyorkfed.org/markets/treasury-repo-reference-rates-information',
      ],
      [
        'CME · MNQ contract',
        'https://www.cmegroup.com/markets/equities/nasdaq/micro-e-mini-nasdaq-100.contractSpecs.html',
      ],
    ]
      .map(
        ([title, url]) => `<p><a target="_blank" rel="noopener noreferrer" href="${url}">${title} ↗</a></p>`,
      )
      .join('');
  }
  function list() {
    $('book-list').innerHTML =
      books
        .map(([cat, title, author, m], i) => {
          const s = db.library[title]?.stage || 'To read';
          return (category === 'All topics' ||
            category === cat ||
            category === s ||
            (category === 'Ten-month path' && m)) &&
            [cat, title, author].join(' ').toLowerCase().includes(query.toLowerCase())
            ? `<button type="button" data-study="book:${i}" aria-pressed="${selection === i}"><small>${m ? 'M' + m + ' · ' : ''}${cat} · ${s}</small><strong>${esc(title)}</strong></button>`
            : '';
        })
        .join('') || '<p>No matches in this filter.</p>';
  }
  const probability = `<label>Probability of an up close (%)<input required name="prob" type="number" min="0" max="100" step="1" placeholder="0–100"></label>`;
  const metric = (label, v) => `<div><small>${label}</small><strong>${v}</strong></div>`;
  const when = () => new Date().toISOString().slice(0, 10);
  function cases() {
    const matches = days.filter(
      (r) =>
        (filter === 'All sessions' || filter === r[1]) &&
        (reg === 'All regimes' || R.regime(r).includes(reg)),
    );
    const fresh = matches.filter((r) => !db.sessions[r[0]]);
    const controls = `<article class="card"><h3>Regime library · ${days.length} historical sessions</h3><p>Use five prior sessions to forecast the next Nasdaq-100 cash close relative to the previous close. Dates stay hidden until you commit. Daily Treasury observations can include other events.</p><div class="study-grid2"><label>Event<select id="event-group">${opt(['All sessions', 'CPI', 'Employment', 'FOMC', 'Other session'], filter)}</select></label><label>Prior regime<select id="regime">${opt(['All regimes', ...new Set(days.flatMap(R.regime))], reg)}</select></label></div>
   <div class="desk-tabs">${btn('random', 'Draw unseen session', true)}${fresh.length} unseen of ${matches.length} matching</div>
   <details><summary>Guided sessions by theme · original archive</summary>
   <p>For a longer debrief, work through these dated cases. Each theme is a study question, not a forecast signal.</p>
   ${[
     ['Inflation and policy', [1, 2, 6]],
     ['Growth and earnings', [0, 7]],
     ['Volatility and expiry', [8, 9]],
     ['Liquidity and funding', [0, 3, 9]],
     ['Treasury supply', [4, 5]],
   ]
     .map(
       ([label, ix]) =>
         `<strong>${label}</strong><div class="desk-tabs">${ix.map((i) => btn('classic:' + i, DeskData.events[i].name)).join('')}</div>`,
     )
     .join('')}</details>
   <details><summary>Sources and selection</summary><p>2021–25. Random sample within each group, with 24 CPI releases, 24 jobs reports, 24 FOMC decisions and 48 other sessions. Other days may have different news. Preceding curve and trailing changes are from the previous close. Calendar labels come from BLS and the Fed. This mix overweights events and cannot estimate their natural frequency.</p>
   ${['NASDAQ100', 'DGS2', 'DGS10'].map((s) => `<a target="_blank" rel="noopener" href="https://fred.stlouisfed.org/series/${s}">${s} ↗</a>`).join(' · ')}</details></article>`;
    if (!chosen || !matches.includes(chosen))
      chosen = fresh[Math.floor(Math.random() * fresh.length)] || matches[0];
    if (!chosen) return controls + '<p>No matching cases. Broaden either filter.</p>';
    const [id, type, prior, trend, two, ten, slope, ret, y2, y10] = chosen;
    const log = db.sessions[id],
      stamp = id.slice(5, 7) + id.slice(8) + id.slice(0, 4);
    const url =
      type === 'FOMC'
        ? 'https://www.federalreserve.gov/newsevents/pressreleases/monetary' +
          id.replaceAll('-', '') +
          'a.htm'
        : type === 'Other session'
          ? ''
          : 'https://www.bls.gov/news.release/archives/' +
            (type === 'CPI' ? 'cpi' : 'empsit') +
            '_' +
            stamp +
            '.htm';
    return (
      controls +
      `<article class="card"><span class="eyebrow">${type} · ${R.regime(chosen).join(' · ')}</span><h3>Known before the session</h3><div class="study-metrics">${metric('NDX · 5 days', trend + '%') + metric('2Y change', two + ' bp') + metric('10Y change', ten + ' bp') + metric('10Y − 2Y', slope + ' bp')}</div>
   ${
     log
       ? `<p>${esc(log.thesis)} · ${log.prob}% up</p><aside><strong>${prior} → ${id}</strong><div class="study-metrics">${metric('NDX', ret + '%') + metric('2Y', y2 + ' bp') + metric('10Y', y10 + ' bp') + metric('Brier', fmt(R.scores([log]).brier, 3))}</div>${url ? `<a target="_blank" rel="noopener" href="${url}">Original release ↗</a>` : ''}</aside>
   <p>${y2 * y10 < 0 ? 'Yields moved in opposite directions. Compare the policy path with changes in term premium.' : y2 * ret > 0 ? 'Rates and equities moved together. Consider cash flow expectations and policy repricing separately.' : 'Compare the discount-rate channel with growth or risk-premium changes. A daily move alone cannot identify the cause.'}</p>
   <form id="debrief">${text('What evidence did you miss? What would change your view?', 'review', log.review)}${submit('Save debrief')}</form>`
       : `<form id="forecast">${text('Explain two possible outcomes, your preferred one and what would invalidate it.', 'thesis')}${probability}${submit('Commit and reveal')}</form>`
   }
   </article><article class="card"><h3>Prior forecasts</h3><div class="desk-tabs">${
     matches
       .filter((r) => db.sessions[r[0]])
       .map((r) => btn('past:' + r[0], r[0] + ' · ' + r[1]))
       .join('') || 'Commit your first forecast to start a record.'
   }</div></article>`
    );
  }
  // Synthetic, quarter-point NQ trades. Use the same aggregation as imported prints.
  function sample() {
    let s = 'time,price,volume,side\n';
    const floor = 21600 * 4,
      hold = Math.random() < 0.5;
    let bid = floor + 67;
    for (let i = 0; i < 36; i++) {
      const testing = i === 8 || i === 9;
      const n = Math.floor((testing ? 635 : i < 14 ? 375 : 245) + Math.random() * 220);
      const bias =
        [0, 0.04, -0.1, -0.04, 0.045, -0.09, -0.03, -0.09, -0.16, -0.09][i] ??
        (i < 13 ? (hold ? 0.09 : -0.09) : Math.random() * 0.1 - 0.05);
      for (let j = 0; j < n; j++) {
        const buy = Math.random() < 0.5 + bias;
        const size = Math.min(25, 1 + Math.floor(-1.85 * Math.log(1 - Math.random())));
        const ms = Math.floor((60000 * j) / n);
        const time = '10:' + String(i).padStart(2, '0') + ':' + (ms / 1000).toFixed(3).padStart(6, '0');
        s +=
          '2025-06-10 ' + time + ',' + (bid + Number(buy)) / 4 + ',' + size + ',' + (buy ? 'B' : 'S') + '\n';
        if (Math.random() < 0.35 + size * 0.026) bid += buy ? 1 : -1;
        if (i < 8) {
          // Pull back in waves towards the area under study.
          const target = floor + [66, 80, 53, 42, 55, 31, 25, 8][i];
          if (Math.random() < 0.07) bid += Math.sign(target - bid);
          bid = Math.max(floor + 2, bid);
        }
        if (testing || (hold && i <= 12)) bid = Math.max(bid, floor);
      }
    }
    return R.parseTape(s);
  }
  const tapePrice = (p) => p.toFixed(2);
  const signed = (n) => (n == null ? '—' : n > 0 ? '+' + n : String(n));
  let tapeObserver,
    guidedTape = false;
  function chart(bars) {
    const ticks = !!bars.at(-1).levels;
    return `<div class="rt-screen">
      <div class="rt-header"><b>${clip.historical ? 'NQ · historical' : clip.kind === 'Simulated' ? 'NQ · simulated' : 'Imported CSV'}</b><span>${clip.historical ? archive.interval + ' min · OHLCV' : ticks ? '1 min · trades' : 'OHLCV · file interval'} · ET</span><span id="rt-poc"></span></div>
      <div class="rt-tutor">
        <div class="rt-tour"><button type="button" id="rt-guide-toggle" aria-expanded="${guidedTape}" aria-controls="rt-guide">Guide me</button>
        <span id="rt-tip">Follow the numbered highlights on a completed bar.</span></div>
        <div id="rt-guide" ${guidedTape ? '' : 'hidden'}>
          <div id="rt-stops" class="rt-tour" role="group" aria-label="Read this bar step by step"></div>
          <div id="rt-explain" aria-live="polite" aria-atomic="true"></div>
          <div class="rt-tour"><button type="button" id="rt-back">← Back</button>
          <button type="button" id="rt-fwd">Next step →</button>
          <button type="button" id="rt-latest">Latest bar</button></div>
        </div>
      </div>
      <div class="rt-stats" id="rt-stats" aria-live="polite"></div>
      <div class="rt-layout">
        <canvas tabindex="0" id="rt-canvas" role="img" aria-label="Candlesticks and volume. Focus and use left and right arrows to inspect each visible bar."></canvas>
        ${ticks ? '<div class="rt-foot"><div class="rt-head" id="rt-head"></div><div class="rt-row"><span>Price</span><span>Bid</span><span>Ask</span><span>Delta</span></div><div class="rt-rows" tabindex="0" id="rt-rows" aria-label="Footprint rows, highest price first"></div></div>' : ''}
      </div>
      <div class="rt-legend">Tap or use ← → to inspect a candle. With the guide off, hover also works. Color follows the close vs. open. Volume counts contracts.${ticks ? ' Blue shows volume by price so far. Gold marks its busiest price (POC), with ties going to the higher price.' : ''}</div>
    </div>
    ${clip.historical ? '' : ticks ? '<p>Each footprint row shows contracts sold at the bid on the left and bought at the ask on the right. Delta is ask minus bid. The outlined row had the most volume in that minute.</p>' : '<p>For a footprint and a profile, import trade prices with sizes and sides. Completed bars alone cannot recover them.</p>'}
    ${clip.historical ? '' : `<div class="desk-tabs">${btn('read:a-footprint', 'Read a footprint')}${btn('read:a-dom', 'Explore waiting orders in the DOM')}</div>`}`;
  }
  function mountTape() {
    const canvas = $('rt-canvas');
    const bars = clip.bars.slice(0, cursor);
    const profile = R.profile(bars);
    const poc = profile.reduce((best, r) => (r[1] > best[1] ? r : best), [0, 0]);
    if (poc[1]) $('rt-poc').textContent = 'POC ' + tapePrice(poc[0]) + ' · ' + poc[1] + ' lots';
    const cvd = [];
    for (const b of bars) cvd.push((cvd.at(-1) || 0) + (b.d || 0));
    let selected = bars.length - 1,
      first,
      stride,
      start,
      previous;
    // Build the tour only from revealed observations. Never infer execution sides from OHLC.
    const steps = ['Candle', 'Volume'];
    if (bars[0].levels) steps.push('Footprint');
    if (bars[0].d != null) steps.push('Delta');
    if (profile.length) steps.push('Profile');
    steps.push('Check');
    let stage = 0;
    const active = () => (guidedTape ? steps[stage] : '');
    const stops = $('rt-stops');
    stops.innerHTML = steps
      .map((s, i) => `<button type="button" data-focus-step="${i}">${i + 1} · ${s}</button>`)
      .join('');
    function refreshGuide(n) {
      stage = n;
      previous = undefined;
      paint();
    }
    $('rt-guide-toggle').onclick = () => {
      guidedTape = !guidedTape;
      refreshGuide(0);
    };
    stops.onclick = (e) => {
      const b = e.target.closest('[data-focus-step]');
      if (b) refreshGuide(+b.dataset.focusStep);
    };
    $('rt-back').onclick = () => refreshGuide(Math.max(0, stage - 1));
    $('rt-fwd').onclick = () => refreshGuide((stage + 1) % steps.length);
    $('rt-latest').onclick = () => select(bars.length - 1);
    function explain(b, lo, hi) {
      const key = active(),
        ix = selected,
        current = b.time.slice(11);
      const tag = $('rt-guide-toggle');
      tag.setAttribute('aria-expanded', String(guidedTape));
      tag.textContent = guidedTape ? 'Hide guide' : 'Guide me';
      $('rt-tip').textContent = guidedTape
        ? 'Tap a candle to move the guide. The number marks where to look.'
        : 'Follow the numbered highlights on a completed bar.';
      $('rt-guide').hidden = !guidedTape;
      $('rt-poc').classList.toggle('rt-target', key === 'Profile');
      if (!guidedTape) return;
      [...stops.children].forEach((el, i) => el.setAttribute('aria-pressed', String(stage === i)));
      $('rt-fwd').textContent = stage + 1 === steps.length ? 'Read again ↻' : 'Next step →';
      $('rt-back').disabled = !stage;
      $('rt-latest').disabled = ix === bars.length - 1;
      const P = tapePrice,
        ticks = (v) => Math.round(v * 4);
      const spanText = (v) => ticks(v) + ' tick' + (Math.abs(ticks(v)) === 1 ? '' : 's');
      let heading, detail;
      const watch = [];
      if (key === 'Candle') {
        heading = 'Find the body and its closing edge';
        const close = b.c > b.o ? 'upper edge' : b.c < b.o ? 'lower edge' : 'flat body';
        detail =
          `The body runs from ${P(b.o)} to ${P(b.c)}. Its ${close} marks the close. ` +
          (b.h === b.l
            ? 'The entire range is one price. The bar gives no evidence of a move away from it.'
            : `The extremes are ${P(b.l)} and ${P(b.h)}. The bar spans ${spanText(b.h - b.l)}. ` +
              (b.c === b.l
                ? 'It finished at the low.'
                : b.c === b.h
                  ? 'It finished at the high.'
                  : 'Neither extreme held through the close.') +
              ' The candle alone cannot tell you which extreme came first.');
        watch.push('O', 'H', 'L', 'C');
      } else if (key === 'Volume') {
        const prior = bars.slice(Math.max(0, ix - 5), ix);
        const avg = prior.reduce((n, x) => n + x.v, 0) / (prior.length || 1);
        heading = 'Drop straight down to the volume bar';
        detail =
          `Volume was ${b.v}. The change from open to close was ${spanText(b.c - b.o)}. ` +
          (avg
            ? `That is ${fmt(b.v / avg, 2)}× the average of the previous ${prior.length} bar${prior.length > 1 ? 's' : ''} (${fmt(avg)}). `
            : 'There is no nonzero prior average to compare yet. ') +
          'High activity with little net movement can reflect two-way trade. Bar color alone cannot identify the aggressor.';
        watch.push('Vol');
      } else if (key === 'Footprint') {
        const p = edge(b),
          [s, a] = b.levels[p];
        heading = 'Read the cyan row at ' + P(p);
        detail =
          `The bid column counts ${s} sold into bids. The ask column counts ${a} bought at offers. That gives ${a} − ${s} = ${signed(a - s)} delta here. ` +
          (b.c === p
            ? 'The bar closed right on this row.'
            : `It closed ${spanText(Math.abs(b.c - p))} ${b.c > p ? 'above' : 'below'} the row.`) +
          (p === b.l && s > a && b.c > p
            ? ' Buyers met those sales at the low. Check for repeat tests before calling this absorption.'
            : p === b.h && a > s && b.c < p
              ? ' Sellers met those buys at the high. Look for another test before calling this absorption.'
              : '') +
          ' Only separate depth updates could show resting orders refilling.';
      } else if (key === 'Delta') {
        heading = 'Trace the purple cumulative delta line';
        detail =
          `Start at ${signed(cvd[ix - 1] ?? 0)}, then add this bar’s delta (${signed(b.d)}). The running total is ${signed(cvd[ix])} since this tape began. ` +
          (b.d === 0
            ? 'Equal initiated volume gives zero net delta.'
            : `${b.d > 0 ? 'Buyers' : 'Sellers'} initiated more volume. ` +
              (Math.sign(b.d) === Math.sign(b.c - b.o)
                ? 'The bar moved the same way from open to close.'
                : 'The close did not move that way from the open. Check whether opposite orders kept meeting the pressure.')) +
          ' This reading describes past trades.';
        watch.push('Δ', 'CVD');
      } else if (key === 'Profile') {
        const [p, v] = poc;
        heading = 'Find the POC across the revealed tape';
        detail =
          (p < lo || p > hi
            ? 'This price is outside the visible range. Read the highlighted POC in the header. '
            : 'The horizontal gold bar on the right is the longest. ') +
          `${P(p)} has ${v} contracts across all ${bars.length} revealed bars through ${bars.at(-1).time.slice(11)} ET. ` +
          'The footprint’s busiest row counts only the inspected minute. A high total shows activity, without promising support or resistance.';
      } else {
        heading = 'Describe the evidence before looking ahead';
        detail =
          `Mark this bar’s high ${P(b.h)} and low ${P(b.l)}. Would repeated trades outside that range support your explanation? What would an immediate return inside mean? ` +
          (ix < bars.length - 1
            ? 'Use → on the chart to check the next revealed bar.'
            : cursor < clip.bars.length
              ? 'Write a forecast below or observe the next bar without scoring.'
              : 'This was the last bar. Pick an earlier candle to review.');
        watch.push('H', 'L');
      }
      [...$('rt-stats').children].forEach((el) =>
        el.classList.toggle('rt-target', watch.includes(el.firstChild.textContent.trim())),
      );
      $('rt-explain').innerHTML =
        `<b>${stage + 1} / ${steps.length} · ${esc(current)} ET · ${esc(heading)}</b><div>${esc(detail)}</div>`;
    }
    function edge(b) {
      if (clip.kind === 'Simulated' && b.levels[21600]) return 21600;
      return b.d > 0 ? b.h : b.l;
    }

    function inspect(i) {
      if (previous === i) return;
      previous = i;
      const b = bars[i];
      $('rt-stats').innerHTML = [
        ['ET', b.time.slice(11)],
        ['O', tapePrice(b.o)],
        ['H', tapePrice(b.h)],
        ['L', tapePrice(b.l)],
        ['C', tapePrice(b.c)],
        ['Vol', b.v],
        ['Δ', signed(b.d)],
        ['CVD', b.d == null ? '—' : signed(cvd[i])],
      ]
        .filter(([k]) => !clip.historical || !['Δ', 'CVD'].includes(k))
        .map(([k, v]) => `<span>${k} <b>${esc(v)}</b></span>`)
        .join('');
      if (!b.levels) return;
      const levels = Object.entries(b.levels).sort((a, b) => b[0] - a[0]);
      const peak = levels.reduce((best, [p, [s, a]]) => (s + a > best[1] ? [p, s + a] : best), [0, 0]);
      $('rt-head').textContent = 'Footprint · ' + b.time.slice(11) + ' ET';
      const list = $('rt-rows');
      const cell = (n, up) =>
        `<span style="background:rgba(${up ? '20,184,166' : '244,87,112'},${0.04 + (0.7 * n) / peak[1]})">${n}</span>`;
      list.innerHTML = levels
        .map(
          ([p, [s, a]]) =>
            `<div class="rt-row${p === peak[0] ? ' rt-max' : ''}"><span>${tapePrice(+p)}</span>${cell(s, false)}${cell(a, true)}<span style="color:${a === s ? '#cfd9e6' : a > s ? '#42ddc5' : '#ff8592'}">${signed(a - s)}</span></div>`,
        )
        .join('');
      const target =
        active() === 'Footprint' ? list.children[levels.findIndex(([p]) => +p === edge(b))] : null;
      if (target) target.classList.add('rt-target');
      const max = target || list.querySelector('.rt-max');
      if (max) list.scrollTop = max.offsetTop - list.clientHeight / 2 + max.offsetHeight / 2;
    }
    function paint() {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = devicePixelRatio || 1;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      const c = canvas.getContext('2d');
      c.scale(ratio, ratio);
      c.font = '11px ui-monospace, Consolas, monospace';
      c.textBaseline = 'middle';
      const right = w - 70,
        end = right - (poc[1] ? Math.min(76, w * 0.13) : 0);
      first = Math.max(0, bars.length - Math.min(48, Math.max(6, Math.floor((end - 8) / 9))));
      const visible = bars.slice(first);
      const hi = Math.max(...visible.map((b) => b.h)),
        lo = Math.min(...visible.map((b) => b.l));
      const top = 15,
        bottom = h - (visible[0].d == null ? 106 : 172);
      const span = Math.max(1, hi - lo);
      const y = (p) => (top + bottom) / 2 + (((hi + lo) / 2 - p) * (bottom - top)) / span;
      stride = (end - 8) / Math.max(visible.length, 9);
      start = 8 + stride / 2;
      const x = (i) => start + stride * i;
      selected = Math.max(first, selected);
      const muted = '#a3b5cd',
        grid = '#243449',
        gold = '#f7c86b',
        up = '#2cd3b6',
        down = '#ff7382';
      function line(x1, y1, x2, y2, color, dash = []) {
        c.beginPath();
        c.moveTo(x1, y1);
        c.lineTo(x2, y2);
        c.setLineDash(dash);
        c.strokeStyle = color;
        c.stroke();
      }
      function txt(s, x, y, color = muted, align = 'left') {
        c.fillStyle = color;
        c.textAlign = align;
        c.fillText(s, x, y);
      }
      const last = visible.at(-1),
        closeY = y(last.c);
      const step =
        [0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((n) => n >= span / 6) ||
        Math.ceil(span / 6);
      for (
        let j = Math.ceil(((hi + lo) / 2 - span / 2) / step);
        j <= Math.floor(((hi + lo) / 2 + span / 2) / step);
        j++
      ) {
        const t = y(j * step);
        line(4, t, right, t, grid);
        if (Math.abs(closeY - t) > 17) txt(tapePrice(j * step), right + 5, t);
      }
      const hasDelta = last.d != null;
      const volBase = h - (hasDelta ? 92 : 28),
        maxV = Math.max(...visible.map((b) => b.v), 1);
      const minC = Math.min(...cvd.slice(first)),
        maxC = Math.max(...cvd.slice(first));
      const cy = (v) => h - 32 - (40 * (v - minC)) / (maxC - minC || 1);
      line(4, bottom + 15, right, bottom + 15, grid);
      line(4, volBase, right, volBase, grid);
      txt('VOL', right + 5, volBase - 50);
      txt(maxV, right + 5, volBase - 31);
      if (hasDelta) {
        txt('CVD', right + 5, h - 68, '#b9a6ff');
        txt(signed(cvd.at(-1)), right + 5, h - 48);
      }
      const every = Math.max(1, Math.ceil(60 / stride));
      for (let i = 0; i < visible.length; i += every) {
        line(x(i), 8, x(i), h - 24, grid);
        txt(visible[i].time.slice(11, 16), Math.max(x(i), 21), h - 11, muted, 'center');
      }
      for (const [p, v] of profile) {
        if (p < lo || p > hi) continue;
        const width = ((right - end - 2) * v) / poc[1],
          height = Math.max(1, Math.min(8, ((bottom - top) * 0.25) / span));
        c.fillStyle = p === poc[0] ? gold : '#436aa2';
        c.fillRect(right - width, y(p) - height / 2, width, height);
        if (p === poc[0]) line(4, y(p), right, y(p), gold, [4, 5]);
      }
      if (clip.kind === 'Simulated' && lo <= 21600 && hi >= 21600)
        line(4, y(21600), right, y(21600), '#7fc9ff', [2, 3]);
      const width = Math.min(23, Math.max(3, Math.floor(stride * 0.65)));
      visible.forEach((b, i) => {
        const color = b.o > b.c ? down : b.o === b.c ? '#bdccdc' : up;
        line(x(i), y(b.h), x(i), y(b.l), color);
        c.fillStyle = color;
        c.fillRect(x(i) - width / 2, y(Math.max(b.o, b.c)), width, Math.max(1.6, Math.abs(y(b.o) - y(b.c))));
        c.globalAlpha = 0.72;
        c.fillRect(x(i) - width / 2, volBase, width, (-53 * b.v) / maxV);
        c.globalAlpha = 1;
        if (i && hasDelta) line(x(i - 1), cy(cvd[first + i - 1]), x(i), cy(cvd[first + i]), '#b9a6ff');
      });
      const at = x(selected - first);
      line(at, 6, at, h - 24, '#d1dfef', [3, 3]);
      line(4, closeY, right, closeY, last.c >= last.o ? up : down, [3, 4]);
      c.fillStyle = last.c >= last.o ? up : down;
      c.fillRect(right, closeY - 9, 68, 18);
      txt(tapePrice(last.c), right + 5, closeY, '#07131c');
      const focus = active();
      const bar = bars[selected];
      if (focus) {
        const accent = '#68deff';
        c.save();
        c.setLineDash([]);
        c.lineWidth = 1.6;
        function point(x, y, w, h) {
          const cy = Math.max(13, y);
          const dx = x + w / 2 > right - 35 ? -1 : 1;
          const cx = x + dx * (w / 2 + 16);
          c.fillStyle = 'rgba(104,222,255,.11)';
          c.fillRect(x - w / 2, y - h / 2, w, h);
          c.strokeStyle = accent;
          c.strokeRect(x - w / 2, y - h / 2, w, h);
          line(cx, cy, x + (dx * w) / 2, y, accent);
          c.beginPath();
          c.arc(cx, cy, 9, 0, Math.PI * 2);
          c.fillStyle = accent;
          c.fill();
          txt(String(stage + 1), cx, cy, '#091726', 'center');
        }
        if (focus === 'Candle') point(at, (y(bar.h) + y(bar.l)) / 2, width + 6, y(bar.l) - y(bar.h) + 7);
        if (focus === 'Volume') {
          const v = (53 * bar.v) / maxV;
          point(at, volBase - v / 2, width + 6, v + 6);
        }
        if (focus === 'Footprint') {
          const rowY = y(edge(bar));
          line(at, rowY, right, rowY, accent, [3, 3]);
          c.setLineDash([]);
          point(at, rowY, 12, 8);
        }
        if (focus === 'Delta') point(at, cy(cvd[selected]), 10, 10);
        if (focus === 'Profile' && poc[0] >= lo && poc[0] <= hi) {
          const span = right - end;
          point(right - span / 2, y(poc[0]), span, 10);
        }
        if (focus === 'Check') {
          line(4, y(bar.h), right, y(bar.h), accent, [6, 3]);
          line(4, y(bar.l), right, y(bar.l), accent, [6, 3]);
          c.setLineDash([]);
          point(at, (y(bar.h) + y(bar.l)) / 2, width + 6, y(bar.l) - y(bar.h) + 7);
        }
        c.restore();
      }
      inspect(selected);
      explain(bar, lo, hi);
    }
    function select(i) {
      const next = Math.max(first, Math.min(bars.length - 1, i));
      if (next === selected) return;
      selected = next;
      paint();
    }
    const point = (e) =>
      select(first + Math.round((e.clientX - canvas.getBoundingClientRect().left - start) / stride));
    canvas.onpointerdown = point;
    canvas.onpointermove = (e) => {
      if (!guidedTape && (e.pointerType === 'mouse' || e.buttons)) point(e);
    };
    canvas.onkeydown = (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      select(
        e.key === 'Home'
          ? first
          : e.key === 'End'
            ? bars.length - 1
            : selected + (e.key === 'ArrowLeft' ? -1 : 1),
      );
    };
    tapeObserver = new ResizeObserver(paint);
    tapeObserver.observe(canvas);
    paint();
  }
  const archive = { dates: [], loading: false, error: false, day: '', interval: 1, request: 0 };
  const historicalKind = (minutes) => `Historical NQ · ${minutes}m`;

  async function readHistory(key) {
    const response = await fetch('/api/nq-history?month=' + encodeURIComponent(key), {
      signal: AbortSignal.timeout(15000),
      redirect: 'error',
    });
    if (!response.ok) throw Error('History unavailable');
    return response.json();
  }

  let studio;
  function rebuild(at) {
    clip = NQReplay.build(archive, clip.rows, at);
    cursor = clip.cursor;
    draw();
  }
  function mountStudio() {
    studio = NQReplay.mount(archive, clip, {
      cursor,
      load: loadHistory,
      rebuild,
      update(n) {
        const moved = n !== cursor;
        cursor = n;
        if (moved) {
          clip.last = '';
          $('next-bar').reset();
          $('nq-result').textContent = '';
        }
        $('next-bar').hidden = cursor === clip.bars.length;
        $('nq-question').textContent =
          `Will the next ${archive.interval}m candle close above ${clip.bars[cursor - 1].c.toFixed(2)}?`;
      },
    });
    $('next-bar').onfocusin = () => studio?.pause();
  }
  async function loadHistory(day = '') {
    const id = ++archive.request;
    clip = null;
    archive.loading = true;
    archive.error = false;
    draw();
    try {
      if (!archive.dates.length || day === 'latest' || Date.now() - archive.updated > 3600000) {
        const [old, recent, minutes] = await Promise.all([
          readHistory('index'),
          readHistory('recent').catch(() => null),
          window.academyStore?.isOwner
            ? readHistory('minutes').catch(() => ({ state: 'retry', dates: {} }))
            : null,
        ]);
        if (id !== archive.request) return;
        if (!Array.isArray(old) || !old.length) throw Error('Missing index');
        const dates = [
          ...new Set([...old, ...(recent?.dates || []), ...Object.keys(minutes?.dates || {})]),
        ].sort();
        if (!dates.every((d) => typeof d === 'string' && /^20\d\d-\d\d-\d\d$/.test(d)))
          throw Error('Invalid index');
        archive.dates = dates;
        archive.recent = recent;
        archive.minutes = minutes;
        archive.updated = Date.now();
      }
      if (day === 'random') {
        const pool = archive.dates.filter((d) => d !== archive.day);
        day = pool[Math.floor(Math.random() * pool.length)];
      }
      if (!day || day === 'latest') day = archive.dates.at(-1);
      if (!archive.dates.includes(day)) throw Error('Invalid session');
      archive.day = day;
      let raw, bars;
      archive.ticker = '';
      const contract = archive.minutes?.dates?.[day];
      if (contract) {
        try {
          const rows = await readHistory('minute-' + day);
          if (id !== archive.request) return;
          bars = ReplayMath.normalize(day, rows, 1);
          archive.ticker = contract;
        } catch {
          // Separate KV keys can propagate at different times.
          if (id !== archive.request) return;
          if (!archive.recent?.dates.includes(day)) throw Error('Minute history unavailable');
        }
      }
      archive.base = bars || day <= '2026-09-01' ? 1 : 5;
      if (archive.base === 5) raw = await readHistory('day-' + day);
      else if (!bars) {
        const key = day.slice(0, 7);
        if (archive.month !== key) {
          const [data, extra] = await Promise.all([
            readHistory(key),
            day < '2026' ? readHistory('ext-' + key).catch(() => null) : null,
          ]);
          if (id !== archive.request) return;
          Object.assign(archive, { month: key, data, extra });
        }
        const daytime = archive.data[day].map((row, i) => [i, ...row]);
        raw = daytime.concat(archive.extra?.[day] || []).sort((x, y) => x[0] - y[0]);
      }
      if (id !== archive.request) return;
      clip = NQReplay.build(archive, bars || ReplayMath.normalize(day, raw, archive.base));
      cursor = clip.cursor;
    } catch {
      if (id !== archive.request) return;
      archive.error = true;
      archive.month = '';
    }
    archive.loading = false;
    if (tab === 'tape') draw();
  }
  function historyControls() {
    if (archive.loading) return '<article class="card" role="status">Loading NQ replay…</article>';
    if (archive.error)
      return `<article class="card" role="alert">Couldn’t load this session. Check your connection or sign in again. ${btn('retry-nq', 'Retry', true)} ${btn('random-nq', 'Choose another session')}</article>`;
    if (!clip?.historical)
      return `<article class="card">${btn('live-nq', 'Return to historical NQ', true)}</article>`;
    return NQReplay.html(archive);
  }
  function archiveNote() {
    const { base, day, recent, dates, minutes, ticker } = archive;
    const latestMinute = Object.keys(minutes?.dates || {})
      .sort()
      .at(-1);
    const status = {
      off: 'Waiting for the MASSIVE_API_KEY secret on the Cloudflare Worker.',
      pending: 'Waiting for the first scheduled check.',
      access: 'Check the Cloudflare secret and your Futures Basic access in Massive.',
      limited: 'Request limit reached. The Worker will retry automatically.',
      retry: 'Source temporarily unavailable. Automatic retries are on.',
      ready: latestMinute
        ? 'Latest complete one-minute session · ' + latestMinute
        : 'No complete session returned yet.',
    };
    const source = ticker
      ? '<a href="https://massive.com/docs/rest/futures/aggregates" target="_blank" rel="noopener noreferrer">Massive</a> · ' +
        esc(ticker) +
        ' · one-minute contract bars'
      : base === 5
        ? '<a href="https://github.com/cjosh4toyotas-stack/silver-bullet-backtest" target="_blank" rel="noopener noreferrer">Silver Bullet public archive</a> · delayed continuous NQ, five-minute bars'
        : day < '2026'
          ? '<a href="https://www.kaggle.com/datasets/tgtanalytics/nq-futures-1min-bar-2022-2025" target="_blank" rel="noopener noreferrer">TGT Analytics</a> · one-minute bars'
          : '<a href="https://github.com/getdata-finance/nq-1m-ohlcv-stocks-historical-data" target="_blank" rel="noopener noreferrer">GetData</a> · one-minute bars · <a href="https://github.com/Rahulfx802/nq-trading-academy/blob/main/docs/GetData-LICENSE.txt">MIT license</a>';
    return `<details class="card"><summary>Archive · ${dates.length} sessions &nbsp; / &nbsp; Chart controls and study methods</summary>
    ${minutes ? `<p id="massive-status"><b>Massive · 1m</b> · ${esc(status[minutes.state])} ${minutes.checked ? 'Last check ' + new Date(minutes.checked).toLocaleString() + '.' : ''} Futures Basic has an eight-hour delay. Full sessions are imported after the delay, using one contract for the entire day.</p>` : ''}
    <p>${source}. Sessions follow New York trading dates. The time picker, crosshair and axis use your selected zone. Go stops at the last closed candle. Drag to pan, pinch or scroll to zoom, drag an axis to rescale and double-click it to reset. Click a bar to pin it. Focus the chart to use ← → or Space.</p>
    <p>Cloudflare checks the five-minute feed every six hours. The community source can lag, skip holidays or stop updating. Last check ${recent?.checked ? new Date(recent.checked).toLocaleString() : 'pending'}. Prices can be roll-adjusted. Five-minute days cannot show one-minute candles. Missing periods are never filled. The final candle of a session can be shorter than the selected interval.</p>
    <p>VWAP weights each source bar's typical price by its volume. Estimated volume profile spreads each source bar’s volume evenly over the ticks between low and high. Market profile counts each time bracket once per touched row, starting at A. POC is the busiest row’s lower edge. The 70% value area expands toward the heavier adjacent row, lower first on ties. These profiles use the revealed portion of your chosen session. Candle data cannot recover trade direction.</p>
    <p>Shading follows New York time. Violet marks 18:00–03:00, blue 03:00–09:30, amber the first 30 minutes of US cash trading and green the final hour. These are study windows.</p>
    <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts™ © 2026 TradingView, Inc.</a></details>`;
  }

  function tape() {
    const b = clip?.bars.slice(0, cursor),
      bar = b?.at(-1),
      finished = cursor === clip?.bars.length;
    const hist = clip?.historical;
    return `${historyControls()}
    ${
      hist
        ? `<article class="card nq-practice"><div id="nq-result">${esc(clip.last)}</div>
    <form id="next-bar"><h3 id="nq-question"></h3>${text('Location, effort, alternative explanation and invalidation', 'thesis', '', 300)}${probability}${submit('Record and reveal one bar')}</form></article>${archiveNote()}`
        : bar
          ? `<article class="card"><span class="eyebrow">${clip.kind} · ${esc(clip.kind === 'Simulated' ? bar.time.slice(11) : bar.time)} ET · ${cursor} / ${clip.bars.length}</span>
    ${clip.kind === 'Simulated' ? '<p><b>Watch 21,600.</b> Compare selling at the low with the close. Does the level hold or break?</p>' : ''}
    ${chart(b)}
    <b>Latest completed bar</b>
    <div class="study-metrics">${metric('Close', bar.c) + metric('Volume', bar.v) + metric('Delta', bar.d ?? '—') + metric('CVD', bar.d == null ? '—' : b.reduce((s, x) => s + x.d, 0))}</div>
    ${clip.last ? `<aside>${esc(clip.last)}</aside>` : ''}
   ${finished ? '<strong>Session finished</strong>' : `<div class="desk-tabs">${btn('skip', 'Next bar')}${btn('skip5', 'Skip 5 bars')}<small>Observe without scoring</small></div><form id="next-bar"><h3>Will the next bar close above ${bar.c}?</h3>${text('Location, effort, alternative explanation and invalidation', 'thesis', '', 300)}${probability}${submit('Record and reveal one bar')}</form>`}</article>`
          : ''
    }
   <details class="card"><summary>Other modes · Import CSV or simulate trades</summary>
   <p>Use a single NQ or MNQ contract and session in ET. Your file stays on this device. Only saved forecasts and outcomes sync.</p>
   <div class="desk-tabs">${btn('sample', 'New simulated tape')}<label>Import CSV<input id="tape-file" type="file" accept=".csv,text/csv"></label></div>
   <details><summary>CSV formats · 10 MB limit</summary><p>One row per completed bar in Eastern time, ordered earliest first. Optional signed delta column. For a developing volume profile, supply actual trades in time order with B for buyer-initiated and S for seller-initiated. Ticks form one-minute bars. CVD starts at zero at file start.</p><pre>time,open,high,low,close,volume,delta
2024-05-02 09:30,17500,17503,17499,17502,300,46</pre><pre>time,price,volume,side
2024-05-02 09:30:01,17500.25,5,B</pre><p>Include at least six bars. No fill or queue assumptions. OHLC data alone cannot reconstruct an intrabar footprint.</p></details></details>`;
  }
  function journal() {
    const a = draft || db.research[edit] || {};
    return `<div class="study-pair"><article class="card"><h3>${edit < 0 ? 'New study' : 'Update study'}</h3><form id="research-note">
   ${field('Study name', 'title', a.title)}${text('Hypothesis, exact signal, horizon and invalidation', 'rule', a.rule)}${text('Baseline, competing explanation and holdout dates', 'baseline', a.baseline)}
   ${text('Sample, results, costs and next test', 'result', a.result, 800, false)}
   <label>Net outcomes in R · optional, comma separated<textarea name="values" rows="2" maxlength="900">${esc(a.values)}</textarea></label>
   <label>Regime or event tag<input name="tag" maxlength="60" value="${esc(a.tag)}"></label>
   ${submit('Save study')} ${btn('new', 'Clear form')}</form></article><article class="card"><div class="between"><h3>Research log</h3>${btn('export', 'Export work')}</div>
   <p class="muted">Each update saves the previous rule and date if the rule changes. Use separate entries for competing variants. Standard errors assume independent outcomes.</p>
   ${
     db.research
       .map((v, i) => {
         const r = R.experiment(v.values ? v.values.split(',').map(Number) : []);
         return `<details><summary>${esc(v.title)} · ${esc(v.tag)} · ${v.date}</summary>
    <p>${esc(v.rule)}</p><p>${esc(v.baseline)}</p><p>${esc(v.result)}</p>
    ${r.n ? `<p>n = ${r.n} · Mean ${fmt(r.avg, 3)} R · SE ${fmt(r.se, 3)} R</p>` : ''}
    ${(v.history || []).map((h) => `<small>${h.date} · ${esc(h.rule)}</small><br>`).join('')}${btn('edit:' + i, 'Update')}</details>`;
       })
       .join('') || '<p>Start with one testable question from the library.</p>'
   }</article></div>`;
  }
  function score() {
    const sets = [
      ['Historical · next day', Object.values(db.sessions)],
      ...[
        ...new Set([
          1,
          5,
          15,
          ...db.tape.map((r) => Number(/^Historical NQ · (\d+)m$/.exec(r.kind)?.[1])).filter(Boolean),
        ]),
      ]
        .sort((a, b) => a - b)
        .map((minutes) => [
          historicalKind(minutes) + ' · next bar',
          db.tape.filter((v) => v.kind === historicalKind(minutes)),
        ]),
      ['Imported · next bar', db.tape.filter((v) => v.kind === 'Imported')],
      ['Simulated · next bar', db.tape.filter((v) => v.kind === 'Simulated')],
    ];
    return (
      `<article class="card"><h3>Probability calibration</h3><p>For a 70% forecast, an up close scores 0.09, a flat or lower close scores 0.49. The Brier score averages those squared errors. Lower is better. A constant 50% forecast scores 0.25. Replaying a date can repeat observations. Use fresh sessions for evaluation. Small samples are noisy. Blue shows mean forecast in each band and green shows observed frequency.</p></article>` +
      sets
        .map(([title, rows]) => {
          const s = R.scores(rows);
          return `<article class="card"><h3>${title}</h3><div class="study-metrics">${metric('Forecasts', s.n) + metric('Mean forecast', fmt(s.forecast) + '%') + metric('Up closes', fmt(s.observed) + '%') + metric('Brier', fmt(s.brier, 3))}</div>
    ${Array.from({ length: 10 }, (_, i) => {
      const band = R.scores(rows.filter((r) => Math.min(9, Math.floor(r.prob / 10)) === i));
      return !band.n
        ? ''
        : `<p>${i * 10}–${i === 9 ? 100 : i * 10 + 9}% · n=${band.n} · ${fmt(band.forecast)}% forecast / ${fmt(band.observed)}% observed</p><div class="scale"><i style="width:${band.forecast}%"></i><b style="width:${band.observed}%"></b></div>`;
    }).join('')}
    <details><summary>Forecast history</summary>${rows
      .slice()
      .reverse()
      .map((v) => `<p>${esc(v.time)} · ${v.prob}% · ${v.hit ? 'Up' : 'Flat or down'}<br>${esc(v.thesis)}</p>`)
      .join('')}</details></article>`;
        })
        .join('') +
      btn('export', 'Export work')
    );
  }
  function projects() {
    return (
      '<article class="card"><h3>Field studies · ' +
      FieldStudies.length +
      ' cases</h3><p>Write your reasoning before revealing the comparison. Each case uses illustrative inputs. Keep alternative explanations and revise after a week.</p></article>' +
      FieldStudies.map(([title, ids, prompt, answer, test], i) => {
        const item = db.challenges[title];
        return `<details class="card" id="project-${i}"><summary>${i + 1}. ${esc(title)} ${item ? ' · attempted' : ''}</summary><p>${esc(prompt)}</p><form data-project="${i}">${text('Your calculation or interpretation and a reason to doubt it', 'answer', item?.answer)}${submit(item ? 'Compare again' : 'Save and compare')}</form>${item ? `<aside>${esc(answer)}</aside><p>${esc(test)}</p>${btn('study:' + i, 'Create a research study')}` : ''}<div class="desk-tabs">${topics(ids)}</div></details>`;
      }).join('')
    );
  }
  const values = (f) => Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, v.trim()]));
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target,
      v = values(f);
    if (Object.entries(v).some(([k, x]) => f.elements.namedItem(k)?.required && !x))
      return alert('Fill the required fields.');
    if (f.id === 'book-note') {
      const title = books[selection][1],
        notes = db.library[title]?.notes || [];
      if (
        !persist('library', {
          ...db.library,
          [title]: {
            stage: v.stage,
            notes:
              v.note || v.chapter
                ? [{ date: when(), chapter: v.chapter || 'Note', note: v.note }, ...notes]
                : notes,
          },
        })
      )
        return;
    } else if (f.id === 'forecast') {
      if (db.sessions[chosen[0]]) return;
      if (
        !persist('sessions', {
          ...db.sessions,
          [chosen[0]]: { ...v, prob: +v.prob, hit: chosen[7] > 0, time: chosen[0] },
        })
      )
        return;
    } else if (f.id === 'debrief') {
      if (!persist('sessions', { ...db.sessions, [chosen[0]]: { ...db.sessions[chosen[0]], ...v } })) return;
    } else if (f.id === 'research-note') {
      if (
        v.values &&
        v.values.split(',').some((x) => !x.trim() || !Number.isFinite(+x) || Math.abs(+x) > 1e6)
      )
        return alert('Use comma-separated numeric outcomes in R.');
      const old = db.research[edit],
        rows = db.research.slice(),
        history = old?.history || [];
      rows[edit < 0 ? rows.length : edit] = {
        ...v,
        date: when(),
        history: old && old.rule !== v.rule ? [...history, { date: old.date, rule: old.rule }] : history,
      };
      if (!persist('research', rows)) return;
      edit = -1;
      draft = null;
    } else if (f.id === 'next-bar') {
      const prev = clip.bars[cursor - 1],
        next = clip.bars[cursor],
        hit = next.c > prev.c;
      if (!persist('tape', [...db.tape, { ...v, prob: +v.prob, hit, time: prev.time, kind: clip.kind }]))
        return;
      cursor++;
      clip.last =
        'Forecast ' + v.prob + '% up · ' + prev.c + ' → ' + next.c + ' · ' + (hit ? 'Up' : 'Flat or down');
    } else if (f.dataset.project) {
      const i = +f.dataset.project,
        key = FieldStudies[i][0];
      if (!persist('challenges', { ...db.challenges, [key]: { ...v, date: when() } })) return;
      draw();
      $('project-' + i).open = true;
      $('project-' + i).scrollIntoView();
      return;
    }
    notice = 'Recorded · ' + titles[tab];
    draw();
  });
  root.addEventListener('input', (e) => {
    if (e.target.id === 'book-query') {
      query = e.target.value;
      list();
    }
  });
  root.addEventListener('change', async (e) => {
    const el = e.target;
    if (el.id === 'book-category') {
      category = el.value;
      list();
    }
    if (el.id === 'event-group' || el.id === 'regime') {
      if (el.id === 'regime') reg = el.value;
      else filter = el.value;
      chosen = null;
      draw();
    }
    if (el.id === 'tape-file' && el.files[0]) {
      const id = ++archive.request;
      archive.loading = false;
      try {
        if (el.files[0].size > 10000000) throw Error('Use a file under 10 MB.');
        const data = await el.files[0].text();
        if (id !== archive.request) return;
        clip = { bars: R.parseTape(data), kind: 'Imported' };
        archive.error = false;
        cursor = 4;
        if (tab === 'tape') draw();
      } catch (err) {
        if (id !== archive.request || tab !== 'tape') return;
        if (!clip) draw();
        $('study-notice').textContent = err.message;
        el.value = '';
      }
    }
  });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-study]');
    if (!el) return;
    const [a, k] = el.dataset.study.split(':');
    if (a === 'field') {
      open('projects');
      const d = $('project-' + k);
      d.open = true;
      d.scrollIntoView();
      return;
    }
    if (a === 'classic') {
      NQ.goTo('replay');
      const input = $('event-picker');
      input.value = k;
      input.dispatchEvent(new Event('change'));
      return;
    }
    if (a === 'tab') return open(k);
    if (a === 'read') return NQ.goTo(k);
    if (a === 'book') {
      if (!root.contains(el)) {
        category = 'All topics';
        query = '';
      }
      selection = +k;
      open('shelf');
      if (innerWidth < 850) $('book-detail').scrollIntoView();
      return;
    }
    if (a === 'random') {
      const pool = days.filter(
        (r) =>
          r !== chosen &&
          !db.sessions[r[0]] &&
          (filter === 'All sessions' || filter === r[1]) &&
          (reg === 'All regimes' || R.regime(r).includes(reg)),
      );
      if (!pool.length) {
        notice = 'No other unseen cases in this filter.';
      } else chosen = pool[Math.floor(Math.random() * pool.length)];
    }
    if (a === 'past') chosen = days.find((r) => r[0] === k);
    if (a === 'investigate' || a === 'study') {
      const [title, rule] =
        a === 'investigate'
          ? [books[selection][5], books[selection][6]]
          : [FieldStudies[k][0], FieldStudies[k][4]];
      draft = { title, rule };
      edit = -1;
      return open('journal');
    }
    if (a === 'edit' || a === 'new') {
      draft = null;
      edit = a === 'new' ? -1 : +k;
    }
    if (a === 'random-nq') return loadHistory('random');
    if (a === 'live-nq') return loadHistory('latest');
    if (a === 'retry-nq') return loadHistory(archive.day);
    if (a === 'sample') {
      archive.request++;
      archive.loading = false;
      archive.error = false;
      cursor = 9;
      clip = { kind: 'Simulated', bars: sample() };
    }
    if (a === 'skip' || a === 'skip5') {
      cursor = Math.min(clip.bars.length, cursor + (a === 'skip' ? 1 : 5));
      clip.last = 'Observation only · no score recorded';
    }
    if (a === 'export') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }));
      link.download = 'skew-research-' + when() + '.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 2000);
      return;
    }
    draw();
  });
  function lesson(id) {
    const page = $('page-' + id);
    if (!page || !LAB.byId[id] || page.querySelector('.study-extra')) return;
    const related = books
      .map((b, i) => (b[4].split(' ').includes(id) ? btn('book:' + i, b[1]) : ''))
      .join('');
    const field = FieldStudies.findIndex((b) => b[1].split(' ').includes(id));
    const evidence = {
      m0: [
        'Established fact',
        'Each NQ point is $20 per contract. Confirm the multiplier on CME before converting risk.',
      ],
      m14: [
        'Economic mechanism',
        'An upside surprise can change expected policy rates. Identify the component and compare rates over the same interval.',
      ],
      m21: [
        'Market hypothesis',
        'A short-gamma hedge could amplify a move. The sign of dealer inventory is unobserved.',
      ],
      m25: [
        'Established fact',
        'A TPO counts a bracket visiting a row. It cannot tell you the exact seconds spent there.',
      ],
      'a-amt': [
        'Trading hypothesis',
        'Test continuation after two closes beyond prior value. Define the volume threshold and exit before the test.',
      ],
      'a-absorb': [
        'Market hypothesis',
        'Absorption is inferred. Confirm whether repeated executions were met with fresh supply or demand.',
      ],
      m26: [
        'Trading hypothesis',
        'A failed break may reverse. Specify a trigger and compare with matched non-event sessions.',
      ],
      m28: [
        'Established fact',
        'The contract multiplier fixes dollar exposure per point. A stop price cannot guarantee an exit fill.',
      ],
    }[id];
    const card = document.createElement('div');
    card.className = 'study-extra desk';
    card.innerHTML = `<div class="desk-tabs">${field < 0 ? '' : btn('field:' + field, 'Blind case · ' + FieldStudies[field][0])}${btn('tab:journal', 'Research notebook')}</div>${related ? '<details><summary>Related books</summary><div class="desk-tabs">' + related + '</div></details>' : ''}`;
    page.querySelector('.page-header').after(card);
    const review = page.querySelector('.teach-review');
    if (review) {
      const label = evidence || ['Practice example', TUTORS[id].memory];
      const box = document.createElement('details');
      box.innerHTML = `<summary>Evidence guide · ${esc(label[0])}</summary><p>${esc(label[1])}</p><p><b>Established fact</b> · Verify a definition or contract term at the source.</p><p><b>Economic mechanism</b> · Trace a causal channel and state what stays fixed.</p><p><b>Market hypothesis</b> · Name a competing explanation for the observation.</p><p><b>Trading hypothesis</b> · Specify entry, costs and invalidation, then test on unseen data.</p>`;
      page.querySelector('.teach-intro').append(box);
    }
    for (const [selector, label] of [
      ['.teach-steps', 'Mechanism'],
      ['.teach-pictures', 'Diagrams'],
      ['.teach-examples', 'Worked examples'],
      ['.teach-review', 'Common misconceptions and memory drill'],
      ['.modules', 'Advanced mathematics and sources'],
      ['.glance', 'Quick reference'],
      ['.study-grid', 'Practice, limits and further reading'],
    ]) {
      const target = page.querySelector(selector);
      if (!target || target.closest('.study-fold')) continue;
      const fold = document.createElement('details');
      fold.className = 'study-fold';
      fold.innerHTML = '<summary>' + label + '</summary>';
      target.before(fold);
      fold.append(target);
      fold.addEventListener('toggle', () => {
        if (fold.open) window.dispatchEvent(new Event('resize'));
      });
    }
  }
  document.addEventListener('nq:page', (e) => {
    if (e.detail === 'research') draw();
    else {
      studio?.pause();
      host.classList.remove('nqr-wide');
      lesson(e.detail);
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    if (!location.hash && tab === 'tape') return open('tape');
    const id = document.querySelector('.page.active')?.id.slice(5);
    if (id === 'research') draw();
    else lesson(id);
  });
})();
