// Pure rules shared by the course, desk and tests. Timestamps are milliseconds.
(function (root) {
  const DAY = 86400000;
  const stages = ['Unfamiliar', 'Learning', 'Understood', 'Retained', 'Mastered'];
  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function shuffled(q) {
    const order = shuffle(q.o.map((_, i) => i));
    return { ...q, o: order.map((i) => q.o[i]), a: order.indexOf(q.a), w: q.w && order.map((i) => q.w[i]) };
  }
  // Only whole chapter assessments can advance a checkpoint. No invented dates for legacy scores.
  function assess(previous, right, total, confidence, now = Date.now()) {
    const s = { ...previous };
    const pct = Math.round((100 * right) / total);
    const history = (s.history || []).slice();
    if (!history.length && s.total && Number.isFinite(s.last)) {
      history.push([null, Math.round((100 * s.last) / s.total), null]);
    }
    if (pct < 75) {
      delete s.start;
      delete s.week;
      delete s.month;
      delete s.practical;
    } else if (!s.start) s.start = now;
    else if (!s.week && now >= s.start + 7 * DAY) s.week = now;
    else if (s.week && now >= Math.max(s.start + 30 * DAY, s.week + DAY)) s.month = now;
    return {
      ...s,
      last: right,
      total,
      best: Math.max(right, s.best || 0),
      bestPct: Math.max(pct, s.bestPct || (s.total ? Math.round(100*(s.best||0)/s.total) : 0)),
      at: now,
      attempts: (s.attempts || 0) + 1,
      history: [...history, [now, pct, confidence]].slice(-24),
    };
  }
  function progress(s = {}, read = false, now = Date.now()) {
    const pct = s.total && Number.isFinite(s.last) ? Math.round((100 * s.last) / s.total) : null;
    const stage = s.month && s.practical ? 4 : s.week ? 3 : s.start ? 2 : read || s.total ? 1 : 0;
    const due = !s.start
      ? 0
      : !s.week
        ? s.start + 7 * DAY
        : !s.month
          ? Math.max(s.start + 30 * DAY, s.week + DAY)
          : s.month + 30 * DAY;
    return {
      pct,
      stage,
      name: stages[stage],
      due,
      weak: pct !== null && pct < 75,
      days: s.at ? Math.floor((now - s.at) / DAY) : null,
      overdue: !!due && due <= now,
    };
  }
  const tags = [
    ['m7', /yield|discount rate|real rate/i],
    ['a-amt', /sweep|failed auction|false break|liquidity grab/i],
    ['a-absorb', /cvd|absorp|delta divergence|trapped/i],
    ['m14', /cpi|inflation/i],
    ['m15', /nfp|payroll|revision|jobs report/i],
    ['m28', /size|sizing|risk breach|risk limit|stop loss|overlever/i],
    ['m21', /gamma|gex|dealer positioning/i],
    ['p-biases', /tilt|revenge|fomo/i],
    ['m27', /plan broken|invalid setup|checklist|overtrad/i],
    ['m8', /treasury auction|bid.to.cover/i],
    ['p-execution', /slippage|late entry|chased/i],
  ];
  function suggest(rows, matches) {
    if (!Array.isArray(rows)) throw Error('Expected a Kairo backup');
    const counts = new Map();
    for (const row of rows) {
      const p = row?.processLog || {};
      const words = [
        p.errors,
        row?.mistakes,
        row?.mistake,
        String(row?.postTrade||'').split(/[.,;!\n]/).filter(s=>/mistake|ignored|missed|broke|misread|chased|too (big|large)|overtrad|failed to|breach|wrong|violat|panic|tilt|fomo/i.test(s)&&!/(no |avoided |without |did not |didn't )(tilt|fomo|breach|chase|mistake|panic)/i.test(s)).join(' '),
        p.control === 'Tilted' && 'tilt',
        p.limit === 'No' && 'risk breach',
        p.setupOK === 'No' && 'invalid setup',
        /^(no|false|broken|mostly)$/i.test(row?.follow ?? row?.followed_plan ?? row?.followedPlan) &&
          'plan broken',
      ].join(' ');
      for (const [id, pattern] of tags) if (pattern.test(words)) {
        counts.set(id, (counts.get(id) || 0) + 1);
        if(matches)matches[id]=words.match(pattern)[0];
      }
    }
    return [...counts].sort((a, b) => b[1] - a[1]);
  }
  function gex(spot, gamma, contracts, multiplier, sign) {
    return sign * contracts * multiplier * gamma * spot ** 2 * 0.01;
  }
  function strikeNote(rows, spot) {
    const closest = rows.reduce((a, b) => (Math.abs(a.s - spot) <= Math.abs(b.s - spot) ? a : b));
    const sum = rows.reduce((n, r) => n + r.g, 0);
    return (
      'Nearest strike ' +
      closest.s +
      ' · ' +
      closest.g +
      'M USD per 1% move. Static total ' +
      sum +
      'M USD per 1%. Moving the cursor does not reprice these positions. To find a flip, recompute total gamma across candidate spot prices. Dealer positions are assumed.'
    );
  }
  root.Learning = { DAY, stages, shuffle, shuffled, assess, progress, suggest, gex, strikeNote };
})(globalThis);
