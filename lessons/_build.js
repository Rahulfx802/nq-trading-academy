/* Turns lesson data into pages. Runs after content.js and before app.js. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const byId = {};
  window.LAB.lessons.forEach((l, i) => { byId['m' + i] = Object.assign(l, { pre: window.OLD_PRE['m' + i] }); });
  window.NEW_LESSONS.forEach((l, i) => {
    byId[l.id] = l;
    l.quiz.forEach((q, j) => { // spread the right answer across positions
      const k = (i + j * 2) % q.o.length;
      q.o = q.o.slice(k).concat(q.o.slice(0, k));
      q.a = (q.a - k + q.o.length) % q.o.length;
    });
  });
  window.LAB.byId = byId;
  Object.assign(window.LAB.sources, window.NEW_SOURCES);
  window.LAB.glossary.forEach(g => { g[2] = 'm' + g[2]; });
  window.LAB.glossary.push(...window.NEW_GLOSSARY);

  // ---------- figures ----------
  const svg = (w, h, label, body) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
  const txt = (x, y, t, extra = '') => `<text x="${x}" y="${y}" ${extra}>${esc(t)}</text>`;
  const COLORS = ['var(--primary)', 'var(--warning)', 'var(--success)'];
  const FIG = {
    flow(f) {
      const h = f.steps.length * 42;
      return svg(360, h, f.title, f.steps.map((s, i) => `<rect x="40" y="${i * 42 + 4}" width="280" height="28" rx="8" class="box"/>${txt(180, i * 42 + 23, s, 'text-anchor="middle"')}${i ? `<path d="M180 ${i * 42 - 9}v12" class="axis"/>` : ''}`).join(''));
    },
    bars(f) {
      const max = Math.max(...f.data.map(d => Math.abs(d[1])));
      return svg(560, 220, f.title, `<path d="M20 120H550" class="axis"/>` + f.data.map((d, i) => {
        const x = 30 + i * 74, h = Math.abs(d[1]) / max * 85;
        return `<rect x="${x}" y="${d[1] > 0 ? 120 - h : 120}" width="48" height="${h}" fill="var(--${d[1] > 0 ? 'success' : 'danger'})"/>${txt(x + 24, d[1] > 0 ? 112 - h : 136 + h, d[1] + '%', 'text-anchor="middle"')}${txt(x + 24, 214, d[0], 'text-anchor="middle"')}`;
      }).join(''));
    },
    line(f) {
      const all = f.series.flatMap(s => s[1]), lo = Math.min(...all), hi = Math.max(...all);
      const X = i => 40 + i * 500 / (f.x.length - 1), Y = v => 175 - (v - lo) / (hi - lo || 1) * 140;
      return svg(560, 205, f.title,
        `<path d="M40 25V175H545" class="axis"/>` + txt(36, Y(hi) + 4, String(hi), 'text-anchor="end"') + txt(36, Y(lo) + 4, String(lo), 'text-anchor="end"') +
        f.x.map((x, i) => txt(X(i), 193, x, 'text-anchor="middle"')).join('') +
        f.series.map((s, k) => `<polyline fill="none" stroke="${COLORS[k]}" stroke-width="3" points="${s[1].map((v, i) => X(i) + ',' + Y(v)).join(' ')}"/>`).join('') +
        f.series.map((s, k) => `<circle cx="${50 + k * 175}" cy="12" r="5" fill="${COLORS[k]}"/>${txt(60 + k * 175, 16, s[0])}`).join(''));
    },
    profile(f) {
      return svg(420, f.rows.length * 20 + 8, f.title, f.rows.map((r, i) =>
        `${txt(52, i * 20 + 17, r[0], 'text-anchor="end"')}<rect x="60" y="${i * 20 + 5}" width="${r[1] * 28}" height="15" fill="var(--primary)" opacity="0.75"/>${f.marks[r[0]] ? txt(68 + r[1] * 28, i * 20 + 17, f.marks[r[0]]) : ''}`).join(''));
    }
  };

  // ---------- pages ----------
  const main = document.getElementById('main');
  window.NEW_LESSONS.forEach(l => {
    const fig = l.fig ? `<div class="card"><h3>${esc(l.fig.title)}</h3>${FIG[l.fig.type](l.fig)}</div>` : '';
    const table = l.table ? `<div class="card"><h3>Side by side</h3><div class="table-scroll"><table class="lt"><thead><tr>${l.table[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${l.table.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>` : '';
    const demo = l.demo ? `<div class="card demo" data-demo="${l.demo}"></div>` : '';
    main.insertAdjacentHTML('beforeend', `<section id="page-${l.id}" class="page">
      <div class="page-header"><span class="eyebrow"></span><h2>${esc(l.title)}</h2></div>
      ${table}${fig}${demo}
      <div class="step-footer" data-footer="${l.id}"></div></section>`);
  });
})();
