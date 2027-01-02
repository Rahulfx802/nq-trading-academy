(() => {
  'use strict';
  const ranges = {
    cash: [0, 390, 'US cash'],
    full: [-930, 450, 'Full session'],
    overnight: [-930, 0, 'Overnight'],
    asia: [-930, -390, 'Asia · 18–03 ET'],
    london: [-390, 0, 'London · 03–09:30 ET'],
    morning: [0, 150, 'US morning'],
    afternoon: [150, 390, 'US afternoon'],
  };
  function epoch(day) {
    // Trading date is anchored to 09:30 in New York. Trading nights do
    // not include the early Sunday hours when US clocks change.
    const utc = Date.parse(day + 'T14:30:00Z');
    const hour = +new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      hourCycle: 'h23',
    }).format(utc);
    return utc / 1000 + (9 - hour) * 3600;
  }
  function normalize(day, raw, base) {
    const origin = epoch(day);
    const bars = raw.map(([m, o, h, l, c, v], i) => {
      if (
        !Number.isInteger(m) ||
        m % base ||
        m < -930 ||
        m >= 450 ||
        (i && raw[i - 1][0] >= m) ||
        ![o, h, l, c].every((p) => p > 0 && Number.isSafeInteger(p * 4)) ||
        l > Math.min(o, c) ||
        h < Math.max(o, c) ||
        !Number.isSafeInteger(v) ||
        v < 0
      )
        throw Error('Invalid source bar');
      const t = origin + m * 60;
      const time = new Date(Date.parse(day) + (570 + m) * 60000).toISOString().slice(0, 16).replace('T', ' ');
      return { m, t, time, o, h, l, c, v, end: m + base };
    });
    if (bars.filter((b) => b.m >= 0 && b.m < 390).length !== 390 / base)
      throw Error('Incomplete cash session');
    return bars;
  }
  function aggregate(bars, start, interval) {
    const result = [];
    for (const b of bars) {
      const slot = Math.floor((b.m - start) / interval);
      let a = result.at(-1);
      if (!a || a.slot !== slot) result.push({ ...b, slot });
      else {
        a.c = b.c;
        a.end = b.end;
        a.h = Math.max(a.h, b.h);
        a.l = Math.min(a.l, b.l);
        a.v += b.v;
      }
    }
    return result;
  }
  function indicators(bars, source, period = 21) {
    const vwap = [],
      ema = [],
      bands = [],
      sma = [],
      fast = [];
    let money = 0,
      vol = 0,
      j = 0,
      e,
      f;
    for (let i = 0; i < bars.length; i++) {
      const b = bars[i],
        time = b.t;
      while (j < source.length && source[j].m < b.end) {
        const a = source[j++];
        money += ((a.h + a.l + a.c) / 3) * a.v;
        vol += a.v;
      }
      if (vol) vwap.push({ time, value: money / vol });
      e = e == null ? b.c : e + ((b.c - e) * 2) / (period + 1);
      ema.push({ time, value: e });
      f = f == null ? b.c : f + (b.c - f) * 0.2;
      fast.push({ time, value: f });
      if (i + 1 >= period) {
        const win = bars.slice(i + 1 - period, i + 1);
        const value = win.reduce((s, r) => s + r.c, 0) / period;
        const dev = Math.sqrt(win.reduce((s, r) => s + (r.c - value) ** 2, 0) / period);
        sma.push({ time, value });
        bands.push({ time, upper: value + 2 * dev, lower: value - 2 * dev });
      }
    }
    return {
      vwap,
      ema,
      fast,
      sma,
      upper: bands.map((b) => ({ time: b.time, value: b.upper })),
      lower: bands.map((b) => ({ time: b.time, value: b.lower })),
    };
  }
  // Volume is spread over the touched ticks, with boundary bins weighted
  // by their actual overlap. TPO counts each 30-minute bracket once per row.
  function profile(source, start, type, points, bracket = 30) {
    if (!source.length) return null;
    const lo = Math.min(...source.map((r) => r.l)),
      hi = Math.max(...source.map((r) => r.h));
    const width =
      points || [0.25, 0.5, 1, 2, 4, 5, 10, 20, 50, 100, 200].find((n) => (hi - lo) / n <= 32) || 250;
    const bins = new Map();
    for (const b of source) {
      const letter = Math.floor((b.m - start) / bracket);
      for (let i = Math.floor(b.l / width); i <= Math.floor(b.h / width); i++) {
        let bin = bins.get(i);
        if (!bin) {
          bin = { price: i * width, count: 0, letters: new Set() };
          bins.set(i, bin);
        }
        if (type === 'tpo') {
          bin.letters.add(letter);
          bin.count = bin.letters.size;
        } else {
          const overlap = Math.min((i + 1) * width, b.h + 0.25) - Math.max(i * width, b.l);
          bin.count += (b.v * overlap) / (b.h - b.l + 0.25);
        }
      }
    }
    const rows = [...bins.values()].sort((a, b) => a.price - b.price);
    const poc = rows.reduce((best, r, i) => (r.count > rows[best].count ? i : best), 0);
    const total = rows.reduce((s, b) => s + b.count, 0);
    let l = poc,
      h = poc,
      count = rows[poc].count;
    while (count < total * 0.7 && (l > 0 || h < rows.length - 1)) {
      if ((rows[l - 1]?.count ?? -1) >= (rows[h + 1]?.count ?? -1)) count += rows[--l].count;
      else count += rows[++h].count;
    }
    return {
      rows,
      poc,
      l,
      h,
      width,
      total,
      peak: rows[poc].count,
      val: rows[l].price,
      vah: rows[h].price + width - 0.25,
      control: rows[poc].price,
    };
  }
  function clock(zone) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    return (t) => formatter.format(t * 1000);
  }
  globalThis.ReplayMath = { ranges, normalize, aggregate, indicators, profile, clock, epoch };
})();
