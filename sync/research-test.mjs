import test from 'node:test';
import assert from 'node:assert/strict';
import '../research-core.js';
import '../learning-core.js';
const { size, parseTape, scores, experiment, profile } = globalThis.ResearchMath;
test('sizing never forces one contract or breaches the binding room', () => {
  const base = { stop: 25, point: 2 };
  for (const [risk, quantity] of [
    [40, 0],
    [50, 1],
    [51, 1],
    [100, 2],
  ])
    assert.equal(size({ ...base, risk }).quantity, quantity);
  for (const [risk, quantity] of [
    [40, 0],
    [50, 0],
    [51, 0],
    [52, 1],
  ])
    assert.equal(size({ ...base, risk, fees: 1, ticks: 2 }).quantity, quantity);
  assert.equal(size({ ...base, risk: 100, daily: 200, floor: 60, open: 11 }).quantity, 0);
  for (const bad of [{ stop: 0 }, { stop: 1.1 }, { ticks: -3 }, { fees: NaN }, { open: -1 }])
    assert.equal(size({ ...base, risk: 100, ...bad }), null);
});
test('Brier score and sample mean use actual outcomes', () => {
  const s = scores([
    { prob: 70, hit: true },
    { prob: 70, hit: false },
  ]);
  assert.ok(Math.abs(s.brier - 0.29) < 1e-9);
  assert.equal(experiment([1, -1, 2, 2]).avg, 1);
  assert.equal(scores([]).brier, null);
});
test('trade prints form completed bars with a developing profile', () => {
  const bars = parseTape(
    'time,price,volume,side\n' +
      Array.from({ length: 6 }, (_, i) => '2024-01-02 09:3' + i + ',21000,2,S').join('\n'),
  );
  assert.equal(bars[0].d, -2);
  assert.deepEqual(profile(bars.slice(0, 3)), [[21000, 6]]);
  assert.throws(() => parseTape('time,open,high,low,close,volume\n2024-01-02 09:30,10,11,9,20,3'));
});
test('a positive process review produces no journal mistakes', () => {
  assert.deepEqual(Learning.suggest([{ postTrade: 'No FOMO, respected size. Waited for CPI.' }]), []);
});
test('old completed quizzes and practical credit survive a passing retest', () => {
  const old = { last: 3, total: 3, best: 3, start: 1000, week: 2000, month: 3000, practical: 4000 };
  const next = Learning.assess(old, 3, 4, 75, 5000);
  assert.equal(next.bestPct, 100);
  assert.equal(Learning.progress(next).stage, 4);
  assert.equal(next.history[0][1], 100);
});

test('NQ candles start at the cash open and aggregate only their own minutes', () => {
  const rows = Array.from({ length: 390 }, (_, i) => [100 + i, 102 + i, 99 + i, 101 + i, i + 1]);
  const bars = (step) => ResearchMath.historicalBars('2025-10-06', rows, step);
  assert.equal(bars(1).at(-1).time, '2025-10-06 15:59');
  assert.deepEqual(bars(5)[0], { time: '2025-10-06 09:30', o: 100, h: 106, l: 99, c: 105, v: 15 });
  assert.equal(bars(5).length, 78);
  assert.equal(bars(15).length, 26);
  assert.equal(bars(15).at(-1).time, '2025-10-06 15:45');
  assert.equal(
    bars(15).reduce((sum, b) => sum + b.v, 0),
    (390 * 391) / 2,
  );
  assert.throws(() => bars(2));
  rows[1][0] = 101.1;
  assert.throws(() => bars(1));
  rows.pop();
  assert.throws(() => bars(1));
});

test('NQ history route permits only index and month reads and decodes compressed KV', async () => {
  const { nqHistory } = await import('./nq-history.mjs');
  const { gzipSync } = await import('node:zlib');
  const env = {
    NQ_HISTORY: {
      async get(key) {
        if (key === '2025-01') return null;
        if (key === '2025-02') throw Error();
        return new Response(gzipSync(JSON.stringify([key]))).body;
      },
    },
  };
  const get = (key, method = 'GET') =>
    nqHistory(new Request('https://example.org/api/nq-history?month=' + key, { method }), env, {
      'Cache-Control': 'private, no-store',
    });
  assert.equal((await get('index', 'POST')).status, 405);
  assert.equal((await get('2025-13')).status, 400);
  assert.equal((await get('other')).status, 400);
  assert.equal((await get('2025-01')).status, 404);
  assert.equal((await get('2025-02')).status, 503);
  for (const key of ['index', '2025-10']) {
    const response = await get(key);
    assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
    assert.deepEqual(await response.json(), [key]);
  }
});
