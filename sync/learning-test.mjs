import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import '../learning-core.js';
const { assess, progress, DAY, shuffled, gex, suggest, strikeNote } = globalThis.Learning;
const now = Date.UTC(2026, 2, 1);
test('no legacy best-score mastery or imaginary dates', () => {
  const s = { last: 1, best: 10, total: 10 };
  assert.equal(progress(s).stage, 1);
  assert.equal(progress(s).weak, true);
  assert.equal(progress({}, true).stage, 1);
  assert.equal(progress({}).stage, 0);
  const n = assess(s, 10, 10, 90, now);
  assert.deepEqual(n.history, [
    [null, 10, null],
    [now, 100, 90],
  ]);
  assert.equal(progress(n).stage, 2);
});
test('week and month require distinct tests, a case and a fresh pass after a miss', () => {
  let s = assess({}, 3, 4, 70, now);
  s = assess(s, 4, 4, 90, now + 7 * DAY - 1);
  assert.equal(progress(s).stage, 2);
  s = assess(s, 4, 4, 90, now + 7 * DAY);
  assert.equal(progress(s).stage, 3);
  assert.equal(progress(s, false, now + 29 * DAY).overdue, false);
  assert.equal(progress(s, false, now + 30 * DAY).overdue, true);
  s = assess(s, 4, 4, 90, now + 30 * DAY);
  assert.equal(progress(s).stage, 3);
  s.practical = now + 31 * DAY;
  assert.equal(progress(s).stage, 4);
  s = assess(s, 1, 4, 95, now + 32 * DAY);
  assert.equal(progress(s).stage, 1);
  assert.equal(s.best, 4);
  assert.equal(s.practical, undefined);
  assert.equal(progress(s).weak, true);
  let late = assess(assess({}, 4, 4, 95, now), 4, 4, 95, now + 35 * DAY);
  late = assess(late, 4, 4, 95, now + 35 * DAY + 1);
  assert.equal(late.month, undefined);
});
test('randomized keys and explanations stay aligned', () => {
  for (let i = 0; i < 50; i++) {
    const item = shuffled({ o: ['a', 'b', 'c'], w: ['A', 'B', 'C'], a: 1 });
    assert.equal(item.o[item.a], 'b');
    assert.deepEqual(
      item.w,
      item.o.map((x) => x.toUpperCase()),
    );
  }
});
test('journal suggests each topic once per entry, excludes P&L and media', () => {
  assert.deepEqual(
    suggest([
      { processLog: { errors: 'CVD, absorption', limit: 'No' }, postTrade: 'misread CVD', pnl: 1200 },
      { mistake: 'CVD', pnl: -500 },
      { pics: ['CPI'], pnl: -3000 },
    ]),
    [
      ['a-absorb', 2],
      ['m28', 1],
    ],
  );
  assert.throws(() => suggest({}));
});
test('GEX uses signed inventory and per-percent scaling, static strikes do not imply a flip', () => {
  assert.equal(gex(520, 0.015, 5000, 100, -1), -20280000);
  assert.equal(gex(520, 0.015, 5000, 100, 1), 20280000);
  assert.match(
    strikeNote(
      [
        { s: 1, g: -30 },
        { s: 2, g: 90 },
      ],
      1,
    ),
    /Static total 60M/,
  );
});
test('spot model, sensitivities and bond prices agree with parity and finite differences', () => {
  const window = {};
  const source = readFileSync('phase3-calcs.js', 'utf8');
  const prefix = source.slice(0, source.indexOf(';', source.indexOf('window.P3_MATH =')) + 1);
  runInNewContext(prefix + '})();', { window });
  const { blackScholes: bs, bondPrice: price } = window.P3_MATH;
  const near = (a, b, tol = 0.0001) => assert.ok(Math.abs(a - b) < tol, a + ' vs ' + b);
  const x = bs(100, 100, 1, 0.05, 0.2);
  near(x.call, 10.45058);
  near(x.call - x.put, 100 - 100 * Math.exp(-0.05));
  near(x.delta, (bs(100.01, 100, 1, 0.05, 0.2).call - bs(99.99, 100, 1, 0.05, 0.2).call) / 0.02);
  near(x.gamma, (bs(100.01, 100, 1, 0.05, 0.2).delta - bs(99.99, 100, 1, 0.05, 0.2).delta) / 0.02);
  near(x.vega, (bs(100, 100, 1, 0.05, 0.2001).call - bs(100, 100, 1, 0.05, 0.1999).call) / 0.02);
  near(x.theta, (bs(100, 100, 0.9999, 0.05, 0.2).call - bs(100, 100, 1.0001, 0.05, 0.2).call) / 0.0002 / 365);
  near(x.vanna, (bs(100, 100, 1, 0.05, 0.2001).delta - bs(100, 100, 1, 0.05, 0.1999).delta) / 0.02);
  near(
    x.charm,
    (bs(100, 100, 0.9999, 0.05, 0.2).delta - bs(100, 100, 1.0001, 0.05, 0.2).delta) / 0.0002 / 365,
  );
  near(price(5, 5, 10), 1000);
  near(price(0, 5, 1), 1000 / 1.025 ** 2);
  assert.ok(price(4, 6, 10) < price(4, 5, 10));
});
test('paired replay observations and US release time conversions', () => {
  const window = {};
  runInNewContext(readFileSync('desk-data.js', 'utf8'), { window });
  const { events, markets } = window.DeskData;
  assert.equal(events.length, 10);
  assert.equal(markets.length, 12);
  for (const e of events) {
    assert.ok(e.prior < e.date && e.open > 0 && e.close > 0 && e.y0 > 0 && e.y1 > 0);
    assert.equal(new URL(e.source).protocol, 'https:');
  }
  const inZone = (iso, zone) =>
    new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }).format(
      new Date(iso),
    );
  for (const [stamp, ist] of [
    ['2022-09-13T12:30Z', '18:00'],
    ['2022-12-13T13:30Z', '19:00'],
  ]) {
    assert.equal(inZone(stamp, 'America/New_York'), '08:30');
    assert.equal(inZone(stamp, 'Asia/Kolkata'), ist);
  }
});
test('every course ID has a reviewed topic and HTTPS references', () => {
  const window = {};
  runInNewContext(readFileSync('desk-data.js', 'utf8'), { window });
  const ids = Array.from({ length: 30 }, (_, i) => 'm' + i);
  for (let n = 1; n <= 6; n++) {
    const text = readFileSync('lessons/level' + n + '.js', 'utf8');
    ids.push(...Array.from(text.matchAll(/^L\('([^']+)'/gm), (m) => m[1]));
  }
  const { facts, markets, events } = window.DeskData;
  assert.deepEqual(new Set(facts.flatMap((x) => x.ids)), new Set(ids));
  for (const f of facts) {
    assert.ok(f.answer && f.links.length);
    for (const url of f.links) assert.equal(new URL(url).protocol, 'https:');
  }
  for (const e of events) assert.ok(ids.includes(e.id));
  for (const m of markets) assert.ok(ids.includes(m[1]));
});
