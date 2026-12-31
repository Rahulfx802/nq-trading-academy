/* Picture examples added to selected lessons. All prices are made up.
   To remove them: delete this file and its script tag in index.html. */
(() => {
  const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
  const mid = 'text-anchor="middle"', end = 'text-anchor="end"';
  const line = (d, c = 'var(--fg)', w = 2.5, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const level = (y, label, c = 'var(--warning)', x1 = 8, x2 = 352) => line(`M${x1} ${y}H${x2}`, c, 1.5, 'stroke-dasharray="5 4"') + t(x2, y - 5, label, end);
  const box = (x, y, w, h, c, op = .25) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" opacity="${op}"/>`;
  const dot = (x, y, c) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`;
  const G = 'var(--success)', R = 'var(--danger)', W = 'var(--warning)', P = 'var(--primary)';

  const PICS = {
    'a-amt': ['Picture example: acceptance or rejection?', 300,
      box(8, 55, 344, 75, P, .15) + level(55, 'Value high 21,100') + t(12, 124, 'Old value') + t(12, 16, 'A. Accepted: stays above and builds volume') +
      line('M20 110 L50 75 L75 95 L105 62 L130 48 L150 40 L175 47 L200 36 L225 45 L250 33 L280 40 L320 28', G) +
      box(8, 215, 344, 70, P, .15) + level(215, 'Value high 21,100') + t(12, 279, 'Old value') + t(12, 162, 'B. Rejected: pokes out, snaps back inside') +
      line('M20 270 L55 240 L80 255 L120 228 L145 192 L160 185 L172 225 L200 250 L235 238 L270 265 L320 255', R),
      'Judge it by time and volume above the level, not by one wick.'],
    'a-footprint': ['Picture example: reading one footprint bar', 230,
      t(70, 18, 'Price', mid) + t(170, 18, 'Sold at bid', mid) + t(280, 18, 'Bought at ask', mid) +
      [['100.50', 20, 60], ['100.25', 25, 90], ['100.00', 25, 30]].map(([p, b, a], i) => {
        const y = 32 + i * 40;
        return t(70, y + 22, p, mid) + box(120, y, 100, 34, R, .2) + box(230, y, 100, 34, G, i === 1 ? .55 : .2) + t(170, y + 22, b, mid) + t(280, y + 22, a, mid);
      }).join('') +
      line('M255 99 L200 122', W, 2.5) + t(180, 175, 'Diagonal: 90 ask ÷ 25 bid = 3.6', mid) +
      t(180, 198, 'Delta = 180 bought − 70 sold = +110', mid) + t(180, 220, 'Compare each ask with the bid one tick lower', mid),
      'An imbalance shows who was aggressive. Price still has to follow through.'],
    'a-absorb': ['Picture example: absorption at a level', 290,
      level(50, 'Overnight high') + t(12, 18, 'Price') +
      line('M25 150 L60 120 L95 92 L130 62 L165 54 L200 57 L235 53 L265 80 L300 115 L335 140') +
      dot(165, 54, W) + dot(235, 53, W) + t(200, 36, 'Stalls here', mid) +
      t(12, 185, 'Cumulative delta') +
      [10, 24, 38, 54, 68, 80, 90, 76, 58, 42].map((h, i) => box(17 + i * 34, 282 - h, 18, h, i < 7 ? G : R, .7)).join(''),
      'Buying keeps growing but price stops rising. Wait for price to turn before acting.'],
    'm26': ['Picture example: failed auction at value high (short)', 280,
      level(70, 'VAH 21,100') + level(200, 'POC 21,060 (target)', G) +
      line('M20 150 L55 110 L85 125 L120 85 L150 45 L170 80 L200 75 L230 120 L260 108 L295 170 L325 200') +
      line('M135 38 H215', R, 2) + t(220, 36, 'Stop 21,114') + dot(200, 75, W) + t(192, 98, 'Entry 21,096', end) + dot(325, 200, G) +
      t(12, 232, '1. Trades above VAH') + t(12, 250, '2. Closes back inside: absorption seen') + t(12, 268, 'Risk 18 pts, reward 36 pts = 2R ($36 to $72 on 1 MNQ)'),
      'A hypothesis to replay and measure, not a proven win rate.'],
    'a-overnight': ['Picture example: where did overnight trade?', 250,
      box(60, 25, 150, 175, G, .2) + box(60, 200, 150, 12, R, .4) +
      level(200, 'Prior settlement 21,000') + line('M60 25H210', G) + t(220, 30, 'ONH 21,150') + line('M60 212H210', R) + t(220, 228, 'ONL 20,990') +
      t(135, 105, '150 pts above', mid) + t(135, 123, '= 94% of range', mid) + t(135, 245, '10 pts below', mid),
      'At 9:30 ask: is this being sold off, or are new buyers supporting it?'],
    'm28': ['Picture example: end-of-day trailing floor, 50K with $2,000 drawdown', 288,
      line('M20 145 L100 109 L180 55 L260 78 L340 28', G, 3) + line('M20 235 H100 V199 H180 V145 H260 H340 V140', R, 3) +
      [['Start', 20, 145, 235, '50,000', '48,000'], ['Day 1', 100, 109, 199, '50,800', '48,800'], ['Day 2', 180, 55, 145, '52,000', '50,000'], ['Day 3', 260, 78, 145, '51,500', '50,000'], ['Day 4', 340, 28, 140, '52,600', '50,100']]
        .map(([d, x, y, f, bal, fl], i) => { const a = i === 0 ? '' : i === 4 ? end : mid; return dot(x, y, G) + t(x, y - 11, bal, a) + t(x, f + 19, fl, a) + t(x, 280, d, a); }).join(''),
      'Green: closing balance. Red: loss floor. It rises with winning closes, never falls, and here stops at 50,100. Check your firm’s dashboard.']
  };

  Object.entries(PICS).forEach(([id, [title, h, body, note]]) => {
    const page = document.getElementById('page-' + id);
    if (!page) return;
    const card = document.createElement('div');
    card.className = 'card picture-example';
    card.innerHTML = `<h3>${title}</h3><svg class="fig" viewBox="0 0 360 ${h}" role="img" aria-label="${title}" style="max-width:520px">${body}</svg><p class="small muted">${note} Made-up prices.</p>`;
    const before = page.querySelector('.grid-lesson, .step-footer');
    const table = page.querySelector('table');
    const anchor = table && table.closest('.card');
    if (anchor) anchor.after(card);
    else if (before) before.before(card);
    else page.append(card);
  });
})();
