import assert from 'node:assert/strict';
import test from 'node:test';
import { cashOpen, loadSession, parseContract, refreshMinutes } from './nq-massive.mjs';
import { nqHistory } from './nq-history.mjs';
const date = '2026-12-14',
  key = 'fake-test-only';
const now = Date.parse('2026-12-15T06:16:00Z');
function candles(day, ticker, v = 500) {
  return Array.from({ length: 390 }, (_, i) => ({
    ticker,
    session_end_date: day,
    open: 22000,
    high: 22001,
    low: 21998.5,
    close: 21999.75,
    volume: v,
    window_start: (cashOpen(day) + i * 60000) * 1e6,
  }));
}
function memory() {
  const data = new Map();
  const kv = {
    async put(k, v) {
      data.set(k, v);
    },
    async get(k, type) {
      const v = data.get(k);
      return v && type === 'json' ? JSON.parse(v) : v || null;
    },
  };
  return { env: { MASSIVE_API_KEY: key, NQ_HISTORY: kv }, data };
}
const contracts = [
  { product_code: 'NQ', ticker: 'NQZ6', active: true, last_trade_date: '2026-12-18' },
  { product_code: 'NQ', ticker: 'NQH7', active: true, last_trade_date: '2027-03-19' },
];
function api(calls, day = date) {
  return async (uri, opts) => {
    const u = new URL(uri);
    calls.push(u);
    assert.equal(u.origin, 'https://api.massive.com');
    assert.equal(opts.headers.Authorization, 'Bearer ' + key);
    assert.equal(opts.redirect, 'manual');
    assert.equal(uri.includes(key), false);
    if (u.pathname === '/futures/v1/contracts') {
      assert.equal(u.searchParams.get('date'), day);
      return Response.json({ status: 'OK', results: contracts.toReversed() });
    }
    const ticker = u.pathname.split('/').at(-1);
    assert.equal(u.searchParams.get('resolution'), '1min');
    assert.equal(
      u.searchParams.get('window_start.gte'),
      String(Date.parse('2026-12-13T23:00:00Z')) + '000000',
    );
    assert.equal(
      u.searchParams.get('window_start.lt'),
      String(Date.parse('2026-12-14T22:00:00Z')) + '000000',
    );
    return Response.json({
      status: 'OK',
      results: candles(day, ticker, ticker === 'NQH7' ? 740 : 410).reverse(),
    });
  };
}
test('Massive uses NY session dates, parses nanoseconds and requires a complete cash session', () => {
  assert.equal(cashOpen(date), Date.parse('2026-12-14T14:30Z'));
  assert.equal(cashOpen('2026-07-01'), Date.parse('2026-07-01T13:30Z'));
  const rows = candles(date, 'NQZ6');
  const minute0 = rows[0],
    after = rows.slice(1);
  const check = (r) => parseContract(date, 'NQZ6', r);
  for (const bad of [
    { ticker: 'MNQZ6' },
    { session_end_date: '2026-12-11' },
    { low: 22001 },
    { open: 22000.11 },
    { volume: 0 },
    { window_start: minute0.window_start / 1e6 },
  ])
    assert.equal(check([{ ...minute0, ...bad }, ...after]), null);
  assert.equal(check(after), null);
  assert.equal(check([after[0], ...after]), null);
  assert.equal(check(rows).bars.length, 390);
});
test('one active NQ contract wins at roll, with at most three API requests', async () => {
  const calls = [];
  const session = await loadSession(date, key, api(calls));
  assert.equal(session.ticker, 'NQH7');
  assert.equal(session.volume, 740 * 390);
  assert.equal(calls.length, 3);
  assert.deepEqual(session.bars[0], [0, 22000, 22001, 21998.5, 21999.75, 740]);
});
test('missing key is a no-op, valid data publishes before index, public fallback remains separate', async () => {
  const { env, data } = memory();
  const calls = [];
  await refreshMinutes({}, now, api(calls));
  assert.equal(calls.length, 0);
  await refreshMinutes(env, now, api(calls));
  assert.deepEqual([...data.keys()], ['massive/' + date, 'massive/index']);
  assert.equal(JSON.parse(data.get('massive/index')).dates[date], 'NQH7');
  await refreshMinutes(env, now + 60000, api(calls));
  assert.equal(calls.length, 3);
  assert.ok(![...data.values()].some((x) => x.includes(key)));
  const read = (month, owner, target = env) =>
    nqHistory(new Request('https://example.org/api/nq-history?month=' + month), target, {}, owner);
  assert.equal((await read('minutes', false)).status, 403);
  assert.equal((await read('minute-' + date, false)).status, 403);
  assert.equal((await (await read('minutes', true)).json()).dates[date], 'NQH7');
  assert.equal((await (await read('minute-' + date, true)).json()).length, 390);
  assert.equal((await read('minute-' + date, true, {})).status, 404);
  assert.equal((await (await read('minutes', true, {})).json()).state, 'off');
});
test('skip fixed closures and never follow a redirect with the API key', async () => {
  for (const [when, expected] of [['2027-01-02', '2026-12-31'], ['2026-12-26', '2026-12-24']]) {
    const calls = [];
    const { env, data } = memory();
    await refreshMinutes(env, Date.parse(when + 'T10:45Z'), async (url, opts) => {
      calls.push([new URL(url).searchParams.get('date'), new Request(url, opts).redirect]);
      return Response.redirect('https://example.org/', 302);
    });
    assert.deepEqual(calls, [[expected, 'manual']]);
    assert.equal(JSON.parse(data.get('massive/index')).state, 'retry');
    assert.deepEqual([...data.keys()], ['massive/index']);
  }
});
test('eight-hour delay, empty holidays, auth failures and rate limits', async () => {
  const { env, data } = memory();
  const checked = [];
  await refreshMinutes(env, now - 2 * 60000, async (u) => {
    checked.push(new URL(u).searchParams.get('date'));
    return Response.json({ status: 'OK' });
  });
  assert.deepEqual(checked, ['2026-12-11']);
  for (const [status, state] of [
    [401, 'access'],
    [403, 'access'],
    [429, 'limited'],
    [503, 'retry'],
  ]) {
    const next = JSON.parse(data.get('massive/index')).next;
    await refreshMinutes(env, next, async () => new Response('no', { status }));
    const index = JSON.parse(data.get('massive/index'));
    assert.equal(index.state, state);
    assert.ok(index.next >= next + 900000);
    assert.deepEqual(index.dates, {});
  }
});
