import test from 'node:test';
import assert from 'node:assert/strict';
import { readSessions, refreshHistory } from './nq-feed.mjs';
import '../replay-math.js';
const M = globalThis.ReplayMath;
function fixture(day, utc) {
  return Array.from(
    { length: 78 },
    (_, i) =>
      new Date(Date.parse(day + 'T' + utc + ':30:00Z') + i * 300000).toISOString().replace('.000Z', 'Z') +
      ',22000,22001,21999,22000.25,2200',
  ).join('\r\n');
}
const dec = fixture('2026-12-30', '14');
const now = Date.parse('2027-01-02T03:30:00Z');
test('NY trading days use DST and filter incomplete, off-grid, duplicate and unclosed sessions', () => {
  assert.equal(M.epoch('2026-09-04'), Date.parse('2026-09-04T13:30Z') / 1000);
  assert.equal(M.epoch('2026-12-30'), Date.parse('2026-12-30T14:30Z') / 1000);
  assert.equal(Object.values(readSessions(fixture('2026-09-04', '13'), now))[0].length, 78);
  assert.deepEqual(readSessions(dec, Date.parse('2026-12-30T20:00Z')), {});
  for (const s of [
    dec.slice(60),
    dec + '\n' + dec,
    dec.replace('22000', '22000.01'),
    dec.replace('21999', '22222'),
    dec.replace('2200\r', '0\r'),
  ])
    assert.deepEqual(readSessions(s, now), {});
});
test('archive refresh publishes data before its index, is idempotent, and retains valid history after failure', async () => {
  const dates = ['2026-12-29'];
  let info = { dates, checked: 0 };
  const writes = [];
  const kv = {
    get: () => info,
    put(k, v) {
      writes.push(k);
      if (k === 'recent') info = JSON.parse(v);
    },
  };
  const fetchCSV = async () => new Response(dec);
  await refreshHistory(kv, now, fetchCSV);
  assert.deepEqual(writes, ['day-2026-12-30', 'recent']);
  await refreshHistory(kv, now + 60000, fetchCSV);
  assert.equal(writes.length, 2);
  await refreshHistory(kv, now + 86400000, fetchCSV);
  assert.equal(writes.length, 3);
  await refreshHistory(kv, now + 2 * 86400000, async () => new Response('', { status: 429 }));
  assert.deepEqual(info.dates, ['2026-12-29', '2026-12-30']);
  assert.equal(info.ok, false);
});
test('arbitrary intervals and estimated profiles conserve volume with no lookahead', () => {
  const rows = readSessions(dec, now)['2026-12-30'];
  const bars = M.normalize('2026-12-30', rows, 5);
  const part = M.aggregate(bars, 0, 35);
  assert.equal(part.length, 12);
  assert.equal(part.at(-1).end, 390);
  assert.equal(
    part.reduce((s, b) => s + b.v, 0),
    78 * 2200,
  );
  const volume = M.profile(bars, 0, 'volume', 1);
  assert.ok(Math.abs(volume.total - 78 * 2200) < 1e-7);
  const tpo = M.profile(bars, 0, 'tpo', 1, 30);
  assert.equal(tpo.rows[0].count, 13);
  const first = M.indicators(part.slice(0, 1), bars).vwap[0].value;
  bars[10].h = 28000;
  assert.equal(M.indicators(part.slice(0, 1), bars).vwap[0].value, first);
  assert.equal(M.clock('Asia/Kolkata')(bars[0].t), '20:00');
});
