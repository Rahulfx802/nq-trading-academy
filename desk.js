(() => {
  'use strict';
  const { MODS, goTo, isDone, streak } = NQ;
  const { DAY, shuffle, progress, shuffled, stages } = Learning;
  const { events, markets, checked, facts: originalFacts } = DeskData;
  const facts=[...originalFacts,...MODS.map(({id,title})=>{
    const t=TUTORS[id];
    return {type:'Lesson explanation',ids:[id],lesson:id,terms:[title,...t.terms.map(x=>x[0])].join(' · '),answer:t.plain,links:t.refs.map(x=>x[1])};
  })];
  const store = window.academyStore || localStorage;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const by = LAB.byId;
  const has = (id) => Object.hasOwn(by, id);
  const names = new Map(MODS.map((m) => [m.id, m.title]));
  const title = (id) => esc(names.get(id) || 'Lesson');
  const day = (time = Date.now()) => new Date(time).toLocaleDateString('en-CA');
  const date = (ts) =>
    new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const pct = (a, b) => (b ? Math.round((100 * a) / b) + '%' : '—');
  const load = (k, fallback = {}) => {
    try {
      return JSON.parse(store.getItem(k)) || fallback;
    } catch {
      return fallback;
    }
  };
  const key = 'nq_desk_v1';
  const data = load(key);
  for (const k of ['practice', 'exams', 'notes', 'mistakes', 'cases'])
    if (!Array.isArray(data[k])) data[k] = [];
  data.replays ||= {};
  const save = () => {
    document.dispatchEvent(new Event('desk:studied'));
    try {
      store.setItem(key, JSON.stringify(data));
    } catch {
      alert('Study changes could not be saved. Export a backup before closing.');
    }
  };
  // Share the existing progress object so subsequent desk writes preserve study records.
  window.skewWork={
    read:()=>data.research||{},
    write(next){
      const json=JSON.stringify({...data,research:next});
      if(json.length>700000||store.canSave?.(key,JSON.parse(json))===false)return false;
      try {store.setItem(key,json);data.research=next;return true} catch {return false}
    }
  };
  const button = (action, label, strong = false) =>
    `<button class="btn${strong ? ' solid' : ''}" type="button" data-desk="${esc(action)}">${label}</button>`;
  const open = (id) => button('read:' + id, title(id) + ' →');
  const ref = (url, name) =>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`;
  const sources = (f) =>
    f.links
      .map((url, i) => ref(url, i + 1 + ' · ' + new URL(url).hostname.replace('www.', '')))
      .join(' &nbsp; ');
  const options = (id, mods = MODS) =>
    mods
      .map(
        (m) =>
          `<option value="${m.id}" ${m.id === id ? 'selected' : ''}>${m.step} · ${esc(m.title)}</option>`,
      )
      .join('');
  const confidence = `<label>Confidence <select name="confidence" required><option value="">Choose %</option>${[25, 50, 70, 85, 95, 100].map((x) => `<option value="${x}">${x}%</option>`).join('')}</select></label>`;
  const textBox = (label, n = 'answer', value = '') =>
    `<label>${label}<textarea name="${n}" rows="4" required minlength="12" maxlength="650">${esc(value)}</textarea></label>`;
  const submit = (label) => `<button type="submit" class="btn solid">${label}</button>`;
  const panel = (heading, body) => `<article class="card"><h3>${heading}</h3>${body}</article>`;
  const shell = (name, intro) => `<header class="page-header"><h2>${name}</h2><p>${intro}</p></header>`;
  const badge = (p) => `<span class="rank r${p.stage}">${p.name}</span>`;
  const page = $('page-studio');
  let tab = 'mastery',
    topic,
    caseDraft,
    activeEvent = 0,
    market = 0,
    rising = true;
  let suggestions = [],
    notice = '',
    run;
  function topics() {
    const scores = load('nq_lab_quiz');
    return MODS.map((m) => {
      const s = scores[m.id] || {},
        p = progress(s, isDone(m.id));
      const last = data.practice.find((x) => x.id === m.id);
      const missed = last && !last.correct && last.at > (s.at || 0);
      const flagged = data.mistakes.some((x) => x.id === m.id && !x.done);
      const priority =
        (p.weak ? 50 : 0) +
        (p.overdue ? 40 : 0) +
        (missed ? 30 : 0) +
        (flagged ? 20 : 0) +
        (s.month && !s.practical ? 15 : 0);
      return { ...m, s, ...p, missed, flagged, priority };
    });
  }
  const rank = (list) =>
    [...list].sort((a, b) => b.priority - a.priority || (a.pct ?? 101) - (b.pct ?? 101) || a.due - b.due);
  const why = (t) =>
    t.weak
      ? 'Latest ' + t.pct + '%'
      : t.overdue
        ? 'Retest due'
        : t.missed
          ? 'Practice miss'
          : t.flagged
            ? 'Journal'
            : t.s.month && !t.s.practical
              ? 'Case due'
              : t.name;
  const next = (t) => (t.s.month && !t.s.practical ? 'case:' + t.id : 'quiz:' + t.id);
  const dailyPrompts = [
    'CPI beats expectations, two-year yields and the dollar rise, yet NQ rallies. Give three explanations. What evidence would distinguish them?',
    'NQ tests yesterday’s high on rising CVD with little progress. What confirms absorption? What invalidates it? When would you sit out?',
    'A 30-year auction draws higher coverage while yields rise. What else do you need before calling the sale strong?',
    'VXN rises as NQ makes a new high. Name two kinds of option demand that could explain this. How would you tell them apart?',
    'Payrolls beat by 35,000 but prior months lose 60,000 in revisions. Which additional details might change the rates response?',
    'NQ rises while most constituents fall. How could you separate a healthy rotation from a fragile advance?',
    'A popular gamma model flips sign while spot barely moves. What assumptions might have changed? What would you verify independently?',
  ];
  const challenge = () => dailyPrompts[new Date().getDay()];
  function home() {
    const all = topics(),
      queued = rank(all.filter((t) => t.priority)),
      weak = all.filter((t) => t.weak);
    const recent = load('nq_lab_recent', []).find((id) => has(id) && !isDone(id));
    const lesson = recent || all.find((t) => !isDone(t.id))?.id || queued[0]?.id || 'm0';
    const target = queued[0] || all.find((t) => t.id === lesson);
    const cards = load('nq_p3_flashcards');
    const unseen=P3_DATA.FLASHCARDS.filter(c=>!cards[c.id]).length;
    const due = P3_DATA.FLASHCARDS.filter((c) => cards[c.id]?.due <= Date.now()).length;
    const eligible = all.filter(
      (t) =>
        t.s.week ||
        (t.s.history || []).some(
          ([at, score], i, h) => score >= 75 && at && h.slice(i + 1).some(([then]) => then - at >= 7 * DAY),
        ),
    );
    const mastered = all.filter((t) => t.stage === 4).length;
    const metrics = [
      [pct(all.filter((t) => isDone(t.id)).length, all.length), 'Course read', 'read:lessons'],
      [pct(mastered, all.length), 'Mastery', 'mastery'],
      [pct(eligible.filter((t) => t.s.week).length, eligible.length), 'Retention', 'mastery'],
      [due, 'Due · '+P3_DATA.FLASHCARDS.filter(c=>!cards[c.id]).length+' new', due?'due':'read:flashcards'],
      [weak.length, 'Weak lessons', 'weak'],
      [streak() + 'd', 'Study streak', 'read:mylearning'],
    ];
    const plan = [
      [5, due ? 'Review due flashcards' : unseen?'Learn new flashcards':'Practise a formula', due ? 'due' : unseen?'read:flashcards':'formula'],
      [15, 'Read · ' + title(lesson), 'read:' + lesson],
      [
        10,
        queued.length ? 'Revisit · ' + title(target.id) : 'Solve a market scenario',
        queued.length ? next(target) : 'scenario',
      ],
      [
        10,
        all.some((t) => t.flagged) ? 'Review a journal mistake' : 'Replay a historical session',
        all.some((t) => t.flagged) ? 'journal' : 'read:replay',
      ],
      [5, 'Explain from memory · ' + title(target.id), 'case:' + target.id],
    ];
    $('learning-desk').innerHTML = `<div class="card overview">
    <div class="between"><div><span class="eyebrow">${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span><h2>My Learning Desk</h2></div>${button('mastery', 'Study Studio →')}</div>
    <div class="indicators">${metrics.map(([v, n, a]) => `<button type="button" data-desk="${a}"><b>${v}</b>${n}</button>`).join('')}</div>
    <div class="desk-split"><div><h3>Today’s 45 minutes</h3>${Teach.recap(lesson)}${plan.map(([min, n, a]) => `<button type="button" class="plan" data-desk="${a}"><small>${min} min</small><span>${n}</span>→</button>`).join('')}</div>
    <div class="focus"><span class="eyebrow">Thinking challenge</span><p>${challenge()}</p>${button('challenge', 'Write my answer', true)}
    <div class="priorities"><h4>Revision queue</h4>${
      queued
        .slice(0, 3)
        .map(
          (t) =>
            `<button type="button" class="plan" data-desk="${next(t)}"><span>${esc(t.short)}</span><small>${why(t)}</small></button>`,
        )
        .join('') || '<p class="muted">Complete a chapter quiz to schedule your first retest.</p>'
    }</div></div></div></div>`;
  }
  const tabs = {
    mastery: 'Mastery',
    practice: 'Exams & formulas',
    case: 'Explain',
    journal: 'Mistakes',
    notes: 'Notebook',
    tutor: 'Tutor',
    map: 'Concept map',
  };
  function studio() {
    page.innerHTML =
      shell('Study Studio', 'Practise, check your reasoning and choose what to revisit.') +
      `<nav class="desk-tabs" aria-label="Study tools">${Object.entries(tabs)
        .map(
          ([id, label]) =>
            `<button class="btn" type="button" data-desk="${id}" aria-pressed="${tab === id}">${label}</button>`,
        )
        .join('')}</nav><div id="studio-body"></div>`;
    ({ mastery, practice, case: explain, journal, notes: book, tutor, map: conceptMap })[tab]();
  }
  const body = (html) => {
    $('studio-body').innerHTML = html;
  };
  function showTab(name, id) {
    tab = name;
    if (id && has(id)) {
      if (topic !== id) caseDraft = null;
      topic = id;
    }
    topic ||= rank(topics())[0].id;
    goTo('studio');
  }
  let filter = 'all';
  function mastery() {
    const all = topics();
    const forecasts = all
      .flatMap((t) => (t.s.history || []).filter((h) => h[2] != null).map((h) => [h[2], h[1]]))
      .concat(data.practice.filter((x) => x.confidence).map((x) => [x.confidence, x.correct ? 100 : 0]));
    const avg = (i) => Math.round(forecasts.reduce((n, h) => n + h[i], 0) / forecasts.length);
    const gap = avg(0) - avg(1);
    body(`<div class="desk-split">${panel(
      'How mastery works',
      `<p>Mark a lesson read to enter Learning. Score at least 75% on a chapter quiz for Understood. Pass again after 7 days for Retained. Pass after 30 days from the first pass, at least a day after the second, and complete a practical case for Mastered.</p>
  <details><summary>Scoring and review intervals</summary><p>A failed chapter quiz restarts the sequence. Cases use a self-check rubric. Monthly refreshers appear after the last 30-day pass. Practice misses prompt revision separately. An older score without a date needs a fresh pass. Retention shows the share currently retained among lessons with dated, week-spaced tests after a pass. A dash means too little evidence.</p></details>`,
    )}
  ${panel('Confidence calibration', forecasts.length ? `<h2>${avg(0)}% predicted · ${avg(1)}% actual</h2><p>${Math.abs(gap)} percentage points ${gap > 0 ? 'over' : gap < 0 ? 'under' : 'from'} actual across ${forecasts.length} forecasts. Compare your next estimate before revealing answers.</p>` : '<p>Predict a chapter score or answer a studio question to compare confidence with performance.</p>')}</div>
  <div class="desk-tabs">${['all', 'weak', 'queue', ...stages].map((f) => `<button class="btn" type="button" aria-pressed="${f === filter}" data-desk="filter:${f}">${esc(f)} · ${all.filter((t) => match(t, f)).length}</button>`).join('')}</div>
  <div class="card">${
    rank(all.filter((t) => match(t, filter)))
      .map(
        (
          t,
        ) => `<details class="topic-row"><summary>${badge(t)} <strong>${t.step} · ${title(t.id)}</strong> <small>${t.pct == null ? 'Untested' : t.pct + '% latest'} ${t.priority ? ' · ' + why(t) : ''}</small></summary>
  <p>${t.days === null ? 'No dated chapter test' : t.days + ' days since test'} · ${t.due ? 'Retest ' + date(t.due) : 'Initial pass needed'} · Case ${t.s.practical ? 'self-checked' : 'pending'}</p>
  <p>Best ${pct(t.s.best, t.s.total)} · Recent attempts, oldest first</p>
  <div class="desk-tabs">${(t.s.history || [])
    .slice(-6)
    .map(
      ([at, v, c]) =>
        `<span class="rank">${at ? date(at) : 'Legacy'} · ${Number(v)}%${c ? ' (predicted ' + Number(c) + '%)' : ''}</span>`,
    )
    .join('')}</div>
  <div class="desk-tabs">${open(t.id)}${button('quiz:' + t.id, 'Chapter quiz')}${button('case:' + t.id, 'Practical case')}</div></details>`,
      )
      .join('') || 'No lessons in this group yet.'
  }</div>`);
    function match(t, f) {
      return f === 'all' || (f === 'weak' && t.weak) || (f === 'queue' && t.priority) || f === t.name;
    }
  }

  // Mixed exams sample weak lessons first, then previously unseen material.
  const scenarios = [
    [
      'a-absorb',
      'NQ pauses at the prior high. Market buys lift CVD, but each push gains less ground. What would most weaken a passive-seller hypothesis?',
      'A retest above the high holds as volume builds there',
      'The offer continues to replenish at the same price',
      'Price quickly closes back inside yesterday’s range',
      'Acceptance above the level is counterevidence. A brief print above it is insufficient.',
    ],
    [
      'm7',
      'Ten-year nominal yields rise 12 bp, breakevens rise 16 bp and NQ rallies. What did the implied real component do?',
      'Fell about 4 bp',
      'Rose about 12 bp',
      'Rose about 28 bp',
      'Subtract the breakeven change. Lower real yields can ease discount pressure even while nominal yields rise.',
    ],
    [
      'm14',
      'Gasoline drops, headline CPI cools and core services accelerate. Front-end yields rise. What would you examine first?',
      'Core components and revisions relative to expectations',
      'The annual headline alone to infer a policy cut',
      'The level of gasoline as a proxy for wage pressure',
      'A favorable headline can mask persistent components. Check the surprise and what was already priced.',
    ],
    [
      'm21',
      'A dealer model shows large positive GEX. NQ trends sharply lower on news. Which inference is supported?',
      'Other selling may dominate a modeled stabilizing hedge',
      'The trend proves the desk was net short gamma',
      'A positive reading means the model predicted a rally',
      'A model of local hedge sensitivity cannot identify all flows or inventory.',
    ],
    [
      'm8',
      'A 30-year sale draws higher coverage but stops 2 bp above the when-issued yield. Which description fits?',
      'A tail despite higher coverage',
      'A stop-through because coverage improved',
      'A failed sale with no bids at the stop',
      'The tail measures price relative to the pre-sale market. Coverage measures quantities.',
    ],
    [
      's-breadth',
      'Cap-weighted NDX rises as equal-weight NDX falls and most components decline. What would you test?',
      'Whether a few large stocks account for the gain',
      'Whether the advance was uniform across industries',
      'Whether changing the divisor alone raised total earnings',
      'Compare contribution by constituent and sector before attributing an index move to broad demand.',
    ],
    [
      'm15',
      'Payrolls exceed consensus by 35k, with prior months revised down 60k. Which conclusion survives both observations?',
      'The latest surprise is positive but the prior path weakened',
      'The current payroll print missed consensus by 25k',
      'The revision automatically raises the unemployment rate',
      'Different months and surveys answer different questions. Inspect earnings, hours and participation.',
    ],
    [
      'm10',
      'USDJPY falls and US yields soften, yet NQ declines. What evidence would help distinguish carry stress from a pure rate move?',
      'Funding spreads, yen volatility and cross-asset liquidations',
      'The ten-year yield alone, since it captures leverage',
      'The USDJPY close alone, since it measures unwound volume',
      'Funding pressure can swamp a lower discount rate. FX prices do not reveal positions.',
    ],
    [
      'm11',
      'HYG rallies as risk-free yields fall sharply, yet credit spreads widen. How could both be true?',
      'The duration gain may exceed the spread loss',
      'Rising bond prices imply narrower spreads by definition',
      'Wider spreads must raise the price of a fixed coupon',
      'A credit bond contains both rates exposure and credit exposure.',
    ],
    [
      'm17',
      'VIX falls after a policy decision while realized intraday ranges remain large. What might explain the contrast?',
      'An event premium rolled out of forward volatility',
      'Realized range is the sole input to VIX',
      'VIX samples only Nasdaq-100 constituents',
      'VIX reflects forward SPX option prices. A backward-looking range can remain high.',
    ],
  ].map(([id, q, a, b, c, e], i) => ({
    id,
    q,
    o: [a, b, c],
    a: 0,
    e,
    kind: i % 2 ? 'Contradictory evidence' : 'Scenario',
  }));
  for(const {id} of MODS){
    const [q,a,b,c,e]=TUTORS[id].check;
    scenarios.push({id,q,o:[a,b,c],a:0,e,kind:'Lesson scenario'});
  }
  function formulas() {
    const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const stop = rand(9, 34),
      size = rand(1, 6),
      pv = Math.random() < 0.5 ? 2 : 20,
      risk = rand(10, 36) * 25;
    const nom = rand(370, 530),
      real = rand(120, 260),
      win = rand(30, 70),
      reward = rand(2, 4);
    const spot = rand(40, 65) * 10,
      qty = rand(1, 9) * 100,
      sgn = Math.random() < 0.5 ? -1 : 1;
    const assets = rand(60, 80) * 100,
      tga = rand(5, 10) * 100,
      rrp = rand(25, 250);
    const nq = rand(180, 240) * 100,
      vxn = rand(14, 36);
    return [
      [
        'm28',
        `With $${risk} risk and a ${stop}-point stop, how many whole ${pv === 20 ? 'NQ' : 'MNQ'} contracts fit before costs?`,
        Math.floor(risk / (stop * pv)),
        `Round down ${risk} ÷ (${stop} × ${pv}). Zero means the minimum exceeds the budget.`,
      ],
      [
        'm0',
        `${size} ${pv === 20 ? 'NQ' : 'MNQ'} contracts lose ${stop} points each. Loss magnitude in dollars before costs?`,
        size * pv * stop,
        `${size} × ${stop} × $${pv} per point.`,
      ],
      [
        'm7',
        `Ten-year nominal ${nom / 100}%, TIPS ${real / 100}%. Breakeven in basis points?`,
        nom - real,
        'Subtract the same-tenor real yield in basis points from the nominal yield.',
      ],
      [
        'p-expectancy',
        `Win ${win}% at +${reward}R, otherwise lose 1R. Gross expectancy in R?`,
        (win * reward - (100 - win)) / 100,
        'Multiply each signed payoff by its probability, then add.',
      ],
      [
        'm21',
        `Assume ${sgn === 1 ? 'long' : 'short'} ${qty} contracts, multiplier 100, gamma 0.01, spot ${spot}. Signed dollar delta change for +1%?`,
        Learning.gex(spot, 0.01, qty, 100, sgn),
        'Signed quantity × 100 × 0.01 gamma × spot² × 0.01 move. This is a model estimate.',
      ],
      [
        'e-balance',
        `Assets $${assets / 1000}tn, TGA $${tga}bn, ON RRP $${rrp}bn. Proxy in billions?`,
        assets - tga - rrp,
        'Convert trillions to billions before subtracting both balances.',
      ],
      [
        'm18',
        `NQ ${nq}, VXN ${vxn}. Approximate one-day scale in points using the rule of 16?`,
        (nq * vxn) / 1600,
        'Price × (VXN / 100) ÷ 16. A rough volatility scale, without a fixed multiplier.',
      ],
    ].map(([id, q, value, e]) => ({ id, q, value: Number(value.toFixed(2)), e, kind: 'Numerical' }));
  }
  function start(kind) {
    const all = topics(),
      priority = (id) => all.find((t) => t.id === id)?.priority || 0;
    function sample(items, n) {
      const seen = new Set(data.practice.slice(0, 30).map((x) => x.id));
      const score = (x) => priority(x.id) + (seen.has(x.id) ? 0 : 35);
      return shuffle(items)
        .sort((a, b) => score(b) - score(a))
        .slice(0, n);
    }
    const concepts = sample(all, 5).map((t) => {
      const q = shuffle(by[t.id].quiz)[0];
      return { ...q, q: q.t, id: t.id, kind: 'Conceptual' };
    });
    const qs =
      kind === 'formula'
        ? sample(formulas(), 5)
        : kind === 'scenario'
          ? sample(scenarios, 5)
          : shuffle([...concepts, ...sample(formulas(), 4), ...sample(scenarios, 6)]);
    run = { kind, qs: qs.map((q) => (q.o ? shuffled(q) : q)), items: [] };
    showTab('practice');
  }
  function record(item) {
    data.practice.unshift({ ...item, at: Date.now() });
    data.practice.length = Math.min(200, data.practice.length);
    save();
  }
  document.addEventListener('desk:practice', (e) => record(e.detail));
  function practice() {
    const month = day().slice(0, 7);
    const last = data.exams.find((x) => x.month === month);
    if (!run) {
      body(`<div class="desk-split">${panel('Monthly examination', `<p>15 questions · 5 concepts, 4 calculations and 6 market cases. Weak topics and recent misses get priority. Finish with a written review.</p><p>${last ? 'Latest this month · ' + Number(last.score) + '/15' : 'No exam logged this month.'}</p>${button('monthly', last ? 'Retake exam' : 'Begin exam', true)}`)}
    ${panel('Focused practice', `<p>Five questions per round. Numerical inputs change every round. Estimates of confidence feed your calibration report.</p><div class="desk-tabs">${button('scenario', 'Market scenarios')}${button('formula', 'Formula practice')}${button('read:quizzes', 'Phase quizzes')}</div>`)}</div>
    ${panel('Exam history · last 24', data.exams.map((x) => `<details><summary>${date(x.at)} · ${Number(x.score)}/15</summary><p>${esc(x.review)}</p></details>`).join('') || 'Complete a monthly exam to start your history.')}`);
      return;
    }
    const { qs, items, kind } = run;
    const score = items.filter((x) => x.correct).length;
    if (items.length === qs.length && !run.feedback) {
      const misses = items.filter((x) => !x.correct);
      body(
        panel(
          `${score} / ${qs.length} correct`,
          `<p>${misses.length ? 'Review these lessons' : 'All correct this round. Try an explanation without cues.'}</p><div class="desk-tabs">${[...new Set(misses.map((x) => x.id))].map(open).join('')}</div>
    ${kind === 'monthly' ? `<form id="exam-review">${textBox('Which assumption will you test differently next time?')}${submit('Save monthly exam')}</form>` : button('finish', 'Finish round', true)}`,
        ),
      );
      if ($('exam-review'))
        $('exam-review').onsubmit = (e) => {
          e.preventDefault();
          data.exams.unshift({ at: Date.now(), score, month, review: e.target.elements.answer.value });
          data.exams = data.exams.slice(0, 24);
          save();
          run = null;
          practice();
        };
      return;
    }
    const q = qs[items.length - (run.feedback ? 1 : 0)];
    const answer = q.o ? q.o[q.a] : q.value;
    const result = items.at(-1);
    body(
      panel(
        `${items.length + (run.feedback ? 0 : 1)} / ${qs.length} · ${q.kind}`,
        `<progress value="${items.length}" max="${qs.length}"></progress><h3>${esc(q.q)}</h3>
    ${
      run.feedback
        ? `<p class="${result.correct ? 'ok' : 'bad'}">${result.correct ? 'Correct' : 'Review'} · You chose ${esc(run.choice)} · ${result.confidence}% confidence</p><p><strong>${esc(answer)}</strong></p><p>${esc(q.e)}</p><div class="desk-tabs">${button('advance', items.length === qs.length ? 'Results' : 'Next question', true)}${open(q.id)}</div>`
        : `<form id="exam">${q.o ? q.o.map((v, i) => `<label class="pick"><input type="radio" required name="value" value="${i}"> ${esc(v)}</label>`).join('') : '<label>Number only · round to two decimals if needed<input type="number" step="any" name="value" required></label>'}
      ${confidence}${submit('Check answer')}</form>`
    }
    <div class="desk-tabs">${button('abandon', 'End early')}</div>`,
      ),
    );
    if ($('exam'))
      $('exam').onsubmit = (e) => {
        e.preventDefault();
        const f = e.target.elements,
          v = Number(f.value.value);
        const correct = q.o ? v === q.a : Math.abs(v - q.value) < 0.005;
        const item = { id: q.id, confidence: +f.confidence.value, correct };
        run.choice = q.o ? q.o[v] : v;
        run.feedback = true;
        items.push(item);
        record(item);
        practice();
      };
  }
  function explain() {
    const c = by[topic].chapter;
    const isDaily = caseDraft?.daily;
    const example=TUTORS[topic].cases.at(-1);
    const prompt = isDaily ? caseDraft.prompt : example[1]+' Explain each step and what would change your conclusion.';
    const history = data.cases.filter((x) => (isDaily ? x.daily : x.id === topic && !x.daily));
    const check = caseDraft?.text;
    const rubric = [
      'I explained the mechanism in my own words.',
      'I named confirming evidence and an alternative explanation.',
      'I identified what would invalidate my view.',
      'I stated what is missing and when I would stay out.',
    ];
    body(
      panel(
        isDaily ? 'Thinking challenge' : 'Practical case',
        `
  ${isDaily ? '' : `<label>Lesson<select id="case-topic">${options(topic)}</select></label>`}
  <p>${esc(prompt)}</p>
  ${
    check
      ? `<h4>Your reasoning</h4><p>${esc(check)}</p><h4>${isDaily ? 'Self-review' : 'Compare with the lesson'}</h4>
    <p>${isDaily ? 'Separate observations from assumptions. Name the data series, comparison window and result that would change your mind.' : esc(example[2]+' '+example[3])}</p>
    <form id="rubric">${rubric.map((label) => `<label class="pick"><input type="checkbox" name="criteria"> ${label}</label>`).join('')}
    ${submit('Record self-assessment')} ${button('rewrite', 'Edit explanation')}</form>`
      : `<form id="written">${textBox('Explain your view, confirmation, counterevidence and a reason to wait.', 'answer', caseDraft?.edit || '')}${confidence}${submit('Compare my reasoning')}</form>`
  }
    <p class="muted">All four checks are required for a self-assessed pass. Daily challenges are reflective only.</p>
    ${isDaily ? button('case:' + topic, 'Choose a lesson case') : open(topic)}`,
      ) +
        panel(
          'Recent explanations · up to 60 across lessons',
          history
            .map(
              (x) =>
                `<details><summary>${date(x.at)} · ${x.pass ? 'Self-checked' : 'Revisit'} · ${Number(x.confidence)}% confidence</summary><p>${esc(x.prompt)}</p><p>${esc(x.text)}</p></details>`,
            )
            .join('') || 'Your saved comparisons will appear here.',
        ),
    );
    if ($('case-topic'))
      $('case-topic').onchange = (e) => {
        topic = e.target.value;
        caseDraft = null;
        explain();
      };
    if ($('written'))
      $('written').onsubmit = (e) => {
        e.preventDefault();
        const f = e.target.elements;
        if (f.answer.value.trim().length < 12) return f.answer.focus();
        caseDraft = { daily: !!isDaily, prompt, text: f.answer.value, confidence: +f.confidence.value };
        explain();
      };
    if ($('rubric'))
      $('rubric').onsubmit = (e) => {
        e.preventDefault();
        const pass = e.target.querySelectorAll('input:checked').length === 4;
        data.cases.unshift({ ...caseDraft, id: topic, at: Date.now(), pass });
        data.cases = data.cases.slice(0, 60);
        save();
        if (!isDaily) NQ.recordCase(topic, pass);
        caseDraft = isDaily ? { daily: true, prompt } : null;
        explain();
        $('studio-body').insertAdjacentHTML(
          'afterbegin',
          `<p role="status">${pass ? 'Self-check recorded.' : 'Saved for another attempt.'}</p>`,
        );
      };
  }

  const matchedWords=Object.create(null);
  function journal() {
    const misses = [...new Set(data.practice.filter((x) => !x.correct && has(x.id)).map((x) => x.id))];
    body(`<div class="desk-split">${panel(
      'Kairo journal',
      `<p>In Kairo select Backup &amp; Export → Export JSON. Select the file here to look for recurring themes in process errors, risk checks and post-trade reviews. Reimport to refresh.</p>
    <label class="btn">Choose Kairo JSON<input type="file" id="import-journal" accept="application/json,.json" hidden></label>
    <p class="muted">Analysis runs in this tab. Only the topic and count you approve are saved. Mentions can be false positives. P&amp;L is excluded from all scores.</p>
    <p id="journal-notice" role="status">${esc(notice)}</p>
    ${suggestions.map(([id, n]) => `<div class="between"><span>${title(id)} · ${n} ${n === 1 ? 'entry' : 'entries'} · matched “${esc(matchedWords[id])}”</span><div class="desk-tabs">${button('accept:' + id, 'Approve')}${button('skip:' + id, 'Skip')}</div></div>`).join('')}`,
    )}
    ${panel(
      'Log a mistake',
      `<form id="mistake">${textBox('What did you misread? What would you check next time?')}<label>Revision topic<select name="lesson">${options(topic)}</select></label>
    ${button('match', 'Suggest a lesson')}<small id="match-result"></small>${submit('Add to revision')}</form>`,
    )}</div>
    ${panel('Personal mistake library', data.mistakes.map((x, i) => (has(x.id) ? `<div class="entry"><small>${date(x.at)} · ${x.done ? 'Reviewed' : 'To revise'}</small><p>${esc(x.note)}</p><div class="desk-tabs">${open(x.id)}${button('case:' + x.id, 'Explain')}${button('reviewed:' + i, x.done ? 'Reopen' : 'Mark reviewed')}${button('remove:' + i, 'Delete')}</div></div>` : '')).join('') || 'Approve a theme or add your first observation.')}
    ${panel('Practice misses', misses.map((id) => `<div class="between">${open(id)}<small>${data.practice.filter((x) => x.id === id && !x.correct).length} misses · Latest ${data.practice.find((x) => x.id === id).correct ? 'correct' : 'missed'}</small></div>`).join('') || 'Missed studio and phase questions will appear here.')}`);
    $('import-journal').onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      $('journal-notice').textContent = 'Reading locally…';
      suggestions = [];
      try {
        const rows = JSON.parse(await file.text());
        suggestions = Learning.suggest(Array.isArray(rows) ? rows : rows.trades,matchedWords);
        notice = suggestions.length
          ? 'Check each suggested topic before approving.'
          : 'No matching process tags or review terms found. Try a manual entry.';
      } catch {
        notice = 'Could not read this file. Choose a Kairo JSON backup containing an array of entries.';
      }
      if (tab === 'journal') journal();
    };
    $('mistake').onsubmit = (e) => {
      e.preventDefault();
      const f = e.target.elements;
      addMistake(f.lesson.value, f.answer.value, false);
    };
  }
  function addMistake(id, note, imported) {
    if (imported) data.mistakes = data.mistakes.filter((x) => !x.imported || x.id !== id);
    if (data.mistakes.length >= 80) {
      alert('Mistake library full. Export a backup and remove an older entry first.');
      return;
    }
    data.mistakes.unshift({ id, note, at: Date.now(), imported });
    save();
    notice = 'Added to the revision queue.';
    journal();
  }
  function book() {
    const notes = load('nq_p3_notes');
    body(
      panel(
        'Research notebook',
        `<form id="research"><label>Lesson<select name="lesson">${options(topic)}</select></label>
   <label>Question or working hypothesis<input required name="question" maxlength="140"></label>
   ${textBox('Evidence, counterexample and next test')}
   <label>Source or observation date<input name="source" maxlength="200"></label>${submit('Save research note')}</form>`,
      ) +
        panel(
          'Research and lesson notes',
          `<label>Filter notes<input type="search" id="note-search"></label>
   ${data.notes.map((n, i) => (has(n.id) ? `<div class="entry"><small>${date(n.at)}</small><h4>${esc(n.question)}</h4><p>${esc(n.text)}</p><p class="muted">${esc(n.source)}</p>${open(n.id)} ${button('delete:' + i, 'Delete')}</div>` : '')).join('')}
   ${Object.entries(notes)
     .filter(([id, n]) => has(id) && n?.text)
     .map(([id, n]) => `<div class="entry">${open(id)}<p>${esc(n.text)}</p></div>`)
     .join('')}`,
        ),
    );
    $('research').onsubmit = (e) => {
      e.preventDefault();
      const f = e.target.elements;
      if (data.notes.length >= 100) {
        alert('Notebook full. Export a backup and remove an older note first.');
        return;
      }
      data.notes.unshift({
        id: f.lesson.value,
        question: f.question.value,
        text: f.answer.value,
        source: f.source.value,
        at: Date.now(),
      });
      save();
      book();
    };
    $('note-search').oninput = (e) =>
      document
        .querySelectorAll('#studio-body .entry')
        .forEach((el) => (el.hidden = !el.textContent.toLowerCase().includes(e.target.value.toLowerCase())));
  }
  // Local extractive tutor. A multinomial naive Bayes classifier selects a reviewed passage.
  // It cannot create new claims or fetch data, and sees neither trades nor personal notes.
  const tokens = (s) =>
    (s.toLowerCase().match(/[a-z0-9]+/g) || []).map((w) =>
      w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w,
    );
  const corpus = facts.map((f) => tokens(f.terms));
  const vocabulary = new Set(corpus.flat());
  function classify(s) {
    const needle=Study.normalize(s).replace(/\babsor(?:b|bs|p)tion\b/g,'absorption');
    const keyWords=' '+needle.replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ')+' ';
    const match=Mastery.terms.flatMap(t=>[t.q,...(t.q.match(/\b[A-Z]{2,}\b/g)||[])].map(alias=>[Study.normalize(alias).replace(/[^a-z0-9 ]/g,' ').trim(),t]))
      .filter(([key])=>key.length>=3&&keyWords.includes(' '+key+' ')).sort((a,b)=>b[0].length-a[0].length)[0]?.[1];
    if(match)return {type:'Profile workshop',ids:[match.id],terms:match.q,answer:match.q+' · '+match.a,links:match.links};
    const exact=facts.filter(f=>f.lesson).flatMap(f=>[names.get(f.lesson), ...TUTORS[f.lesson].terms.map(x=>x[0])].map(key=>[Study.normalize(key),f]))
      .filter(([key])=>key.length>2&&(' '+needle.replace(/[^a-z0-9 ]/g,' ')+' ').includes(' '+key+' ')).sort((a,b)=>b[0].length-a[0].length);
    if(exact.length) return exact[0][1];
    const query = tokens(needle).filter((w) => vocabulary.has(w));
    if (!query.length) return;
    const scores = corpus.map((words, i) => ({
      i,
      score: query.reduce(
        (sum, w) =>
          sum + Math.log(((words.includes(w) ? 1 : 0) + 0.05) / (words.length + 0.05 * vocabulary.size)),
        0,
      ),
    }));
    return facts[scores.sort((a, b) => b.score - a.score)[0].i];
  }
  const factCard = (f) =>
    `<span class="rank">${f.type}</span><p>${esc(f.answer)}</p>${f.lesson?`<p>${esc(TUTORS[f.lesson].story)}</p>${Teach.worked(TUTORS[f.lesson].cases[0],0)}`:''}<small>${f.lesson?'Lesson sources':'Reviewed point · '+checked} · ${sources(f)}</small>`;
  function tutor() {
    body(
      panel(
        'Ask the study tutor',
        `<p>Search ${facts.length} study cards and lesson explanations by topic. The tutor can match a topic, but cannot verify your personal assumptions or issue live trading calls.</p>
  <form id="ask"><label>Your question<input name="question" required maxlength="250" placeholder="How does a gamma flip work?"></label>${submit('Find an explanation')}</form>
  <div id="reply" aria-live="polite"></div>`,
      ) +
        panel(
          'Topics and examples',
          facts
            .map(
              (f) =>
                `<details><summary>${esc(f.terms)}</summary>${factCard(f)}<div>${open(f.ids[0])}</div></details>`,
            )
            .join(''),
        ),
    );
    $('ask').onsubmit = (e) => {
      e.preventDefault();
      const f = classify(e.target.elements.question.value);
      $('reply').innerHTML = f
        ? `<div class="entry">${factCard(f)}<div class="desk-tabs">${open(f.ids[0])}${button('case:' + f.ids[0], 'Test my explanation')}</div></div>`
        : '<p>No reviewed topic matched. Try one of the terms below.</p>';
    };
  }
  function conceptMap() {
    const l = by[topic];
    const earlier = l.required,
      later = MODS.filter((m) => by[m.id].required.includes(topic)).map((m) => m.id);
    const nodes = (ids) =>
      ids.map((id) => button('map:' + id, title(id))).join('') || '<small>None listed</small>';
    body(
      panel(
        'Connected concepts',
        `<label>Explore from<select id="node">${options(topic)}</select></label>
  <div class="node-map"><div><h4>Prerequisites</h4>${nodes(earlier)}</div>
  <div class="focus"><small>Current lesson</small>${open(topic)}<p>${esc(l.tutor.plain)}</p>${Teach.drill(topic)}</div><div><h4>Builds toward</h4>${nodes(later)}</div></div>
  <p>Follow a connection to recenter the map.</p><div class="desk-tabs">${nodes(l.related)}${button('read:markets', 'Explore market relationships')}</div>`,
      ),
    );
    $('node').onchange = (e) => {
      topic = e.target.value;
      caseDraft = null;
      conceptMap();
    };
  }
  function relationships() {
    const [name, id, channel, up, down, test] = markets[market];
    $('page-markets').innerHTML =
      shell(
        'Intermarket Relationships',
        'Assume the selected instrument rises. Change the NQ response to test competing explanations.',
      ) +
      `<div class="desk-tabs">${markets.map(([n], i) => `<button class="btn" type="button" data-desk="market:${i}" aria-pressed="${i === market}">${n}</button>`).join('')}</div>
    <article class="card">
      <div class="desk-tabs">${button('rise', 'NQ rises', rising)}${button('fall', 'NQ falls', !rising)}</div>
      <div class="node-map"><div class="focus"><h2>${name} ↑</h2><p>${channel}</p></div>
      <div><span class="eyebrow">Hypothesis →</span><p>${rising ? up : down}</p></div>
      <div class="focus"><h2>NQ ${rising ? '↑' : '↓'}</h2><p>${test}</p></div></div>
      ${Teach.recap(id)}<h3>When the relationship changes</h3><p>${rising ? down : up} Compare both instruments over the same window. A shared catalyst can move both without a direct causal link.</p>
      <div class="desk-tabs">${open(id)}${button('map:' + id, 'Connected concepts')}${button('notes:' + id, 'Log a hypothesis')}</div></article>`;
  }
  function replay() {
    const ev = events[activeEvent],
      log = data.replays[ev.date] || {};
    const change = 100 * (ev.close / ev.open - 1);
    const recap = (label, text) => `<h4>${label}</h4><p>${esc(text)}</p>`;
    const step = log.review ? 4 : log.revised ? 3 : log.view ? 2 : 1;
    $('page-replay').innerHTML =
      '<div class="desk-tabs"><button class="btn" data-study="tab:cases">120 blind sessions</button><button class="btn" data-study="tab:tape">Intraday CSV replay</button></div>'+shell(
        'Historical Replay',
        'Work forward from the prior close. Commit each answer before the next reveal.',
      ) +
      panel(
        'Session',
        `<label>Event<select id="event-picker">${events.map((e, i) => `<option value="${i}" ${activeEvent === i ? 'selected' : ''}>${e.date} · ${e.name}${data.replays[e.date]?.review ? ' ✓' : ''}</option>`).join('')}</select></label>
    <progress max="4" value="${step}"></progress>
    <span class="eyebrow">Step ${step} / 4 · ${ev.prior} close</span><h3>${ev.name}</h3><p>Nasdaq-100 ${ev.open.toFixed(2)} · US 10-year ${ev.y0.toFixed(2)}%</p><p>${ev.before}</p>
    ${log.view ? recap('Your initial view · ' + Number(log.confidence) + '% confidence', log.view) + recap(ev.time, ev.news) : ''}
    ${
      log.revised
        ? recap('Your update', log.revised) +
          `<div class="focus"><span class="eyebrow">Historical observation · ${ev.date}</span>
    <h2>Nasdaq-100 ${change >= 0 ? '+' : ''}${change.toFixed(2)}%</h2>
    <p>Cash close ${ev.close.toFixed(2)} · 10-year ${ev.y1.toFixed(2)}% (${Math.round((ev.y1 - ev.y0) * 100)} bp)</p>
    <small>Daily observations. These include other news and cannot isolate the immediate NQ futures response.</small></div>
    ${recap('Competing interpretations', ev.review)}
    <small>Checked ${checked} · ${ref(ev.source, 'Event source')} · ${ref('https://fred.stlouisfed.org/series/NASDAQ100', 'Nasdaq via FRED')} · ${ref('https://fred.stlouisfed.org/series/DGS10', 'Treasury via FRED')}</small>`
        : ''
    }
    ${
      log.review
        ? recap('Your debrief', log.review) + Teach.recap(ev.id) +
          `<div class="desk-tabs">${open(ev.id)}${button('next-event', 'Next event', true)}${button('repeat', 'Retry session')}</div>`
        : `<form id="replay-form">${textBox(['', 'What is your hypothesis for the next close? What could disprove it?', 'How does the release change your interpretation?', 'Which evidence did you miss? What will you check next time?'][step])}
    ${step === 1 ? confidence : ''}${submit(['', 'Record & reveal event', 'Record & reveal close', 'Save debrief'][step])}</form>`
    }`,
      );
    $('event-picker').onchange = (e) => {
      activeEvent = +e.target.value;
      replay();
    };
    if ($('replay-form'))
      $('replay-form').onsubmit = (e) => {
        e.preventDefault();
        const f = e.target.elements;
        if (f.answer.value.trim().length < 12) return f.answer.focus();
        log[['', 'view', 'revised', 'review'][step]] = f.answer.value;
        if (step === 1) log.confidence = +f.confidence.value;
        data.replays[ev.date] = log;
        save();
        replay();
        $('page-replay').lastElementChild.scrollIntoView({ block: 'end' });
      };
  }

  function lessonTools(id) {
    const l = by[id],
      header = $('page-' + id).querySelector('.page-header');
    let box = $('evidence-' + id);
    if (!box) {
      box = document.createElement('aside');
      box.id = 'evidence-' + id;
      box.className = 'desk evidence';
      header.after(box);
    }
    const f = facts.find((x) => !x.lesson && x.ids.includes(id));
    const s = load('nq_lab_quiz')[id] || {},
      p = progress(s, isDone(id));
    box.innerHTML = `<div class="desk-tabs">${badge(p)}${button('quiz:' + id, 'Test recall')}${button('case:' + id, 'Explain & apply')}${button('map:' + id, 'Concept map')}${button('listen:' + id, '▷ Listen')}${button('stop', 'Stop')}</div>
   <small role="status" id="voice-${id}"></small><details><summary>Evidence &amp; sources · ${f ? 'Selected point checked ' + checked : 'Verification pending'}</summary>
   ${f ? factCard(f) : '<p>Last independent verification pending. Check the sources below before relying on examples or changing specifications.</p>'}
   <p>Trading interpretations are hypotheses. Illustrative chart series are simulations. Historical examples describe their stated period. The review date covers only the point above.</p>
   ${window.courseSources(l)}</details>`;
  }
  function speak(id) {
    const out = $('voice-' + id);
    if (!window.speechSynthesis) {
      out.textContent = 'Speech is unavailable in this browser.';
      return;
    }
    speechSynthesis.cancel();
    const l = by[id],
      msg = new SpeechSynthesisUtterance(
        [names.get(id), l.tutor.plain, l.tutor.story, ...l.tutor.steps.flat(), ...l.tutor.cases[0], l.tutor.memory].join('. '),
      );
    msg.lang = 'en-US';
    msg.onerror = () => {
      out.textContent = 'Audio stopped or unavailable. Check your device’s English voices.';
    };
    msg.onend = () => {
      out.textContent = '';
    };
    speechSynthesis.speak(msg);
  }
  function render(id) {
    window.speechSynthesis?.cancel();
    if (id === 'home') home();
    if (id === 'studio') studio();
    if (id === 'markets') relationships();
    if (id === 'replay') replay();
    if (has(id)) lessonTools(id);
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-desk]');
    if (!btn) return;
    const [action, id] = btn.dataset.desk.split(':');
    if (action === 'read') return goTo(id);
    if (action === 'quiz') {
      goTo(id);
      setTimeout(
        () => document.querySelector('#page-' + id + ' [data-quiz]')?.scrollIntoView({ block: 'center' }),
        350,
      );
      return;
    }
    if (action === 'due') {
      goTo('flashcards');
      document.dispatchEvent(new Event('desk:due'));
      return;
    }
    if (action === 'weak') {
      filter = 'weak';
      showTab('mastery');
      return;
    }
    if (action === 'filter') {
      filter = id;
      mastery();
      return;
    }
    if (action === 'challenge') {
      caseDraft = { daily: true, prompt: challenge() };
      showTab('case');
      return;
    }
    if (Object.hasOwn(tabs, action)) {
      if (action === 'case' && id) caseDraft = null;
      if (action === 'mastery') filter = 'all';
      showTab(action, id);
      return;
    }
    if (action === 'rewrite') {
      caseDraft = { ...caseDraft, edit: caseDraft.text, text: null };
      explain();
    }
    if (['scenario', 'formula', 'monthly'].includes(action)) {
      if (!run || confirm('Start a new round? This ends the current round.')) start(action);
    }
    if (action === 'advance') {
      run.feedback = false;
      practice();
    }
    if (
      action === 'finish' ||
      (action === 'abandon' && confirm('End this round? Individual responses will stay in practice history.'))
    ) {
      run = null;
      practice();
    }
    if (action === 'accept' || action === 'skip') {
      const n = suggestions.find((x) => x[0] === id)?.[1];
      suggestions = suggestions.filter((x) => x[0] !== id);
      if (action === 'accept' && n)
        addMistake(
          id,
          'Kairo · ' + n + ' matching ' + (n === 1 ? 'entry' : 'entries') + ' in the latest approved import.',
          true,
        );
      else journal();
    }
    if (action === 'match') {
      const f = $('mistake').elements;
      const hit = Learning.suggest([{ mistake: f.answer.value }])[0];
      if (hit) f.lesson.value = hit[0];
      $('match-result').textContent = hit
        ? 'Suggested topic selected. Check it before adding.'
        : 'Choose the closest lesson manually.';
    }
    if (action === 'reviewed') {
      data.mistakes[id].done = !data.mistakes[id].done;
      save();
      journal();
    }
    if (action === 'remove' && confirm('Delete this observation?')) {
      data.mistakes.splice(+id, 1);
      save();
      journal();
    }
    if (action === 'delete' && confirm('Delete this research note?')) {
      data.notes.splice(+id, 1);
      save();
      book();
    }
    if (action === 'market') {
      market = +id;
      relationships();
    }
    if (action === 'rise' || action === 'fall') {
      rising = action === 'rise';
      relationships();
    }
    if (action === 'repeat' && confirm('Clear your responses for this event and start again?')) {
      delete data.replays[events[activeEvent].date];
      save();
      replay();
    }
    if (action === 'next-event') {
      activeEvent = (activeEvent + 1) % events.length;
      goTo('replay');
    }
    if (action === 'listen') speak(id);
    if (action === 'stop') window.speechSynthesis?.cancel();
  });
  document.addEventListener('nq:page', (e) => render(e.detail));
  document.addEventListener('nq:progress', () => {
    const id = document.querySelector('.page.active').id.slice(5);
    if (has(id)) lessonTools(id);
    if (id === 'home') home();
  });
  $('page-quizzes')
    .querySelector('.page-header')
    .insertAdjacentHTML(
      'beforeend',
      `<div class="desk-tabs">${button('practice', 'Monthly exam & practice')}${button('case', 'Written explanation')}</div>`,
    );
  $('page-visuallab')
    .querySelector('.page-header')
    .insertAdjacentHTML('beforeend', button('read:replay', 'Open historical replay →'));
  $('page-formulas')
    .querySelector('.page-header')
    .insertAdjacentHTML('beforeend', button('formula', 'Practise with new numbers →'));
  $('page-mylearning')
    .querySelector('.page-header')
    .insertAdjacentHTML('beforeend', button('mastery', 'See all mastery checkpoints →'));
  render(document.querySelector('.page.active').id.slice(5));
})();
