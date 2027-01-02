// Functions shared by the academy tools and the release tests.
(() => {
  function size({ risk, stop, point, daily = Infinity, floor = Infinity, open = 0, fees = 0, ticks = 0 }) {
    if (
      ![risk, stop, point, open, fees, ticks].every((v) => Number.isFinite(v) && v >= 0) ||
      !(daily >= 0 && floor >= 0 && stop > 0 && point > 0) ||
      !Number.isInteger(stop * 4) ||
      !Number.isInteger(ticks)
    )
      return null;
    const cents = Math.floor(100 * Math.max(0, Math.min(risk, daily - open, floor - open)) + 1e-8);
    const unit = Math.ceil(100 * ((stop + 0.25 * ticks) * point + fees) - 1e-8);
    if (!Number.isSafeInteger(cents) || !Number.isSafeInteger(unit) || unit <= 0) return null;
    const quantity = Math.floor(cents / unit);
    return { budget: cents / 100, unit: unit / 100, quantity, total: (quantity * unit) / 100 };
  }
  function scores(rows) {
    const average = (f) => (rows.length ? rows.reduce((s, r) => s + f(r), 0) / rows.length : null);
    return {
      n: rows.length,
      forecast: average((r) => r.prob),
      observed: average((r) => +r.hit * 100),
      brier: average((r) => (r.prob / 100 - Number(r.hit)) ** 2),
    };
  }
  function parseTape(csv) {
    const [header, ...lines] = csv.trim().split(/\r?\n/),
      names = header
        .trim()
        .toLowerCase()
        .split(',')
        .map((s) => s.trim());
    const tick = names.join(',') === 'time,price,volume,side';
    if (
      !tick &&
      !['time,open,high,low,close,volume', 'time,open,high,low,close,volume,delta'].includes(names.join(','))
    )
      throw Error('Use one of the column orders shown below.');
    const bars = [];
    let prior = '';
    for (const [i, line] of lines.entries()) {
      const parts = line.split(',').map((x) => x.trim()),
        time = parts[0];
      const fail = () => {
        throw Error(
          'Check row ' + (i + 2) + ' for missing values, time order, OHLC range, quarter ticks or volume.',
        );
      };
      if (
        parts.length !== names.length ||
        parts.includes('') ||
        !/^\d{4}-\d\d-\d\d[ T]([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,6})?)?$/.test(time) ||
        time < prior ||
        (!tick && time === prior)
      )
        fail();
      prior = time;
      const vals = parts.slice(1, tick ? -1 : undefined).map(Number);
      if (
        !vals.every(Number.isFinite) ||
        !Number.isFinite(Date.parse(time.replace(' ', 'T') + 'Z')) ||
        time.slice(0, 10) !== new Date(time.slice(0, 10) + 'T00:00:00Z').toISOString().slice(0, 10)
      )
        fail();
      const [o, h, l, c, v, d] = vals;
      if (tick) {
        const side = parts[3].toUpperCase();
        if (!(o > 0 && Number.isInteger(o * 4) && Number.isInteger(h) && h > 0 && ['B', 'S'].includes(side)))
          fail();
        const minute = time.slice(0, 16);
        if (bars.at(-1)?.time !== minute)
          bars.push({ time: minute, o, h: o, l: o, c: o, v: 0, d: 0, levels: {} });
        const bar = bars.at(-1);
        bar.c = o;
        bar.h = Math.max(bar.h, o);
        bar.l = Math.min(bar.l, o);
        bar.v += h;
        bar.d += side === 'B' ? h : -h;
        const level = (bar.levels[o] ??= [0, 0]);
        level[side === 'B' ? 1 : 0] += h;
      } else {
        if (
          ![o, h, l, c].every((p) => p > 0 && Number.isInteger(p * 4)) ||
          l > Math.min(o, c) ||
          h < Math.max(o, c) ||
          v < 0 ||
          !Number.isInteger(v) ||
          (d != null && (!Number.isInteger(d) || Math.abs(d) > v))
        )
          fail();
        bars.push({ time, o, h, l, c, v, d });
      }
    }
    if (bars.length < 6) throw Error('Provide at least six bars or six traded minutes.');
    return bars;
  }
  function profile(bars) {
    const levels = new Map();
    for (const b of bars)
      for (const [p, [s, a]] of Object.entries(b.levels || {})) levels.set(+p, (levels.get(+p) || 0) + a + s);
    return Array.from(levels).sort((a, b) => b[0] - a[0]);
  }
  function regime(row) {
    return [
      row[3] > 0 ? 'NDX rising' : row[3] < 0 ? 'NDX falling' : 'NDX flat',
      row[4] > 0 ? '2Y rising' : row[4] < 0 ? '2Y falling' : '2Y flat',
      row[6] < 0 ? 'Inverted' : 'Non-inverted',
    ];
  }
  function experiment(rows) {
    const avg = rows.length ? rows.reduce((s, r) => s + r, 0) / rows.length : null;
    const se =
      rows.length > 1
        ? Math.sqrt(rows.reduce((s, r) => s + (r - avg) ** 2, 0) / (rows.length * (rows.length - 1)))
        : null;
    return { n: rows.length, avg, se };
  }
  // Each row is one validated minute from the 09:30 ET cash open.
  function historicalBars(day, rows, interval) {
    const invalid = () => {
      throw Error('Incomplete NQ session');
    };
    if (
      !/^\d{4}-\d\d-\d\d$/.test(day) ||
      ![1, 5, 15].includes(interval) ||
      !Array.isArray(rows) ||
      rows.length !== 390
    )
      invalid();
    const bars = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!Array.isArray(row) || row.length !== 5) invalid();
      const [o, h, l, c, v] = row;
      if (
        ![o, h, l, c].every((p) => Number.isFinite(p) && p > 0 && Number.isSafeInteger(p * 4)) ||
        l > Math.min(o, c) ||
        h < Math.max(o, c) ||
        !Number.isSafeInteger(v) ||
        v <= 0
      )
        invalid();
      if (i % interval === 0) {
        const t = 570 + i;
        const time =
          day + ' ' + String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
        bars.push({ time, o, h, l, c, v });
      } else {
        const bar = bars.at(-1);
        bar.h = Math.max(bar.h, h);
        bar.l = Math.min(bar.l, l);
        bar.c = c;
        bar.v += v;
      }
    }
    return bars;
  }
  globalThis.ResearchMath = { historicalBars, size, scores, parseTape, profile, regime, experiment };
})();
