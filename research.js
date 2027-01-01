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
  let tab = 'shelf',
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
    $('study-tabs').innerHTML = Object.entries(titles)
      .map(([k, v]) => btn('tab:' + k, v, k === tab))
      .join('');
    $('study-notice').textContent = notice;
    notice = '';
    host.innerHTML = { shelf, cases, tape, journal, score, projects }[tab]();
    if (tab === 'shelf') list();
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
        ([title, url]) =>
          `<p><a target="_blank" rel="noopener noreferrer" href="${url}">${title} ↗</a></p>`,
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
  function sample() {
    let s = 'time,price,volume,side\n',
      tick = 80000;
    for (let i = 0; i < 36; i++) {
      for (let j = 0; j < 35; j++) {
        const buy = Math.random() < (i % 12 < 5 ? 0.63 : 0.43);
        if (Math.random() < 0.62) tick += buy ? 1 : -1;
        s +=
          '2024-01-02 ' +
          (i < 30 ? '09:' + String(i + 30) : '10:0' + (i - 30)) +
          ':' +
          String(j).padStart(2, '0') +
          ',' +
          tick / 4 +
          ',' +
          (Math.floor(Math.random() * 12) + 1) +
          ',' +
          (buy ? 'B' : 'S') +
          '\n';
      }
    }
    return R.parseTape(s);
  }
  function chart(bars) {
    const range = bars.slice(-36),
      hi = Math.max(...range.map((b) => b.h)),
      lo = Math.min(...range.map((b) => b.l)),
      y = (p) => 15 + (180 * (hi - p)) / (hi - lo || 1);
    const profile = R.profile(bars),
      peak = profile.reduce((max, row) => Math.max(max, row[1]), 1);
    const footprints = Object.entries(bars.at(-1).levels || {}).sort((a, b) => b[0] - a[0]);
    return `<svg role="img" aria-label="Visible candles from ${lo} to ${hi}. Developing volume by price on the right for tick files." viewBox="0 0 640 220"><g font-size="12" fill="currentColor"><text x="1" y="14">${hi}</text><text x="1" y="202">${lo}</text></g>
   ${range.map(({ o, h, l, c }, i) => `<g transform="translate(${76 + i * 12},0)" fill="${o <= c ? '#16ad97' : '#e95d66'}"><rect x="-1" y="${y(h)}" width="2" height="${Math.max(1, y(l) - y(h))}"/><rect x="-4" y="${y(Math.max(o, c))}" width="8" height="${Math.max(2, Math.abs(y(c) - y(o)))}"/></g>`).join('')}
   ${profile
     .filter(([p]) => p >= lo && p <= hi)
     .map(
       ([p, v]) =>
         `<rect x="522" y="${y(p)}" width="${(110 * v) / peak}" height="${Math.max(0.6, Math.min(6, 42 / (hi - lo || 1)))}" fill="${v === peak ? '#16ad97' : '#789add'}"/>`,
     )
     .join('')}</svg>
   ${footprints.length ? `<p>Developing volume POC · ${profile.find((r) => r[1] === peak)[0]} · ties favor the higher price. Profile clipped to visible range.</p><details><summary>Current minute footprint · bid × ask</summary>${footprints.map(([p, [s, a]]) => `<div class="between"><b>${p}</b> ${s} × ${a}</div>`).join('')}</details>` : ''}`;
  }
  function tape() {
    const b = clip?.bars.slice(0, cursor),
      bar = b?.at(-1),
      finished = cursor === clip?.bars.length;
    return `<article class="card"><h3>Intraday replay · NQ or MNQ</h3><p>Use a single contract and session in ET. Your file stays in memory on this device. Only a saved forecast and its outcome sync.</p>
   <div class="desk-tabs">${btn('sample', 'New simulated tape')}<label>Import CSV<input id="tape-file" type="file" accept=".csv,text/csv"></label></div>
   <details><summary>CSV formats · 10 MB limit</summary><p>One row per completed bar in Eastern time, ordered earliest first. Optional signed delta column. For a developing volume profile, supply actual trades in time order with B for buyer-initiated and S for seller-initiated. Ticks form one-minute bars. CVD starts at zero at file start.</p><pre>time,open,high,low,close,volume,delta
2024-05-02 09:30,17500,17503,17499,17502,300,46</pre><pre>time,price,volume,side
2024-05-02 09:30:01,17500.25,5,B</pre><p>Include at least six bars. No fill or queue assumptions. OHLC data alone cannot reconstruct an intrabar footprint.</p></details></article>
   ${
     bar
       ? `<article class="card"><span class="eyebrow">${clip.kind} · ${esc(bar.time)} · ${cursor} / ${clip.bars.length}</span>${chart(b)}
   <div class="study-metrics">${metric('Close', bar.c) + metric('Volume', bar.v) + metric('Delta', bar.d ?? '—') + metric('CVD', bar.d == null ? '—' : b.reduce((s, x) => s + x.d, 0))}</div>
   ${clip.last ? `<aside>${esc(clip.last)}</aside>` : ''}
   ${finished ? '<strong>Session finished</strong>' : `<form id="next-bar"><h3>Will the next bar close above ${bar.c}?</h3>${text('Location, effort, alternative explanation and invalidation', 'thesis', '', 300)}${probability}${submit('Record and reveal one bar')}</form><div class="desk-tabs">${btn('skip', 'Observe one bar without scoring')}${btn('skip5', 'Observe up to five bars')}</div>`}</article>`
       : ''
   }`;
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
      ['Imported · next bar', db.tape.filter((v) => v.kind === 'Imported')],
      ['Simulated · next bar', db.tape.filter((v) => v.kind === 'Simulated')],
    ];
    return (
      `<article class="card"><h3>Probability calibration</h3><p>For a 70% forecast, an up close scores 0.09, a flat or lower close scores 0.49. The Brier score averages those squared errors. Lower is better. A constant 50% forecast scores 0.25. Reimported tape can repeat observations. Use fresh sessions for evaluation. Small samples are noisy. Blue shows mean forecast in each band and green shows observed frequency.</p></article>` +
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
      .map(
        (v) => `<p>${esc(v.time)} · ${v.prob}% · ${v.hit ? 'Up' : 'Flat or down'}<br>${esc(v.thesis)}</p>`,
      )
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
      if (!persist('sessions', { ...db.sessions, [chosen[0]]: { ...db.sessions[chosen[0]], ...v } }))
        return;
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
      try {
        if (el.files[0].size > 10000000) throw Error('Use a file under 10 MB.');
        clip = { bars: R.parseTape(await el.files[0].text()), kind: 'Imported' };
        cursor = 4;
        draw();
      } catch (err) {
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
    if (a === 'sample') {
      cursor = 4;
      clip = { kind: 'Simulated', bars: sample() };
    }
    if (a === 'skip' || a === 'skip5') {
      cursor = Math.min(clip.bars.length, cursor + (a === 'skip' ? 1 : 5));
      clip.last = 'Observation only · no score recorded';
    }
    if (a === 'export') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(
        new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }),
      );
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
    else lesson(e.detail);
  });
  document.addEventListener('DOMContentLoaded', () => {
    const id = document.querySelector('.page.active')?.id.slice(5);
    if (id === 'research') draw();
    else lesson(id);
  });
})();
