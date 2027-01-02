// Futures Basic is eight hours delayed. Only the scheduled Worker sends
// this secret to Massive, and only the owner may read its stored data.
const MINUTE = 60000,
  DAY = 1440 * MINUTE;
const format = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  hour: 'numeric',
  hourCycle: 'h23',
});
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
export function cashOpen(day) {
  const winter = Date.parse(day + 'T14:30:00Z');
  return winter + (9 - Number(format.format(winter))) * 60 * MINUTE;
}
export function parseContract(day, ticker, records) {
  const open = cashOpen(day);
  let cashCount = 0,
    volume = 0;
  const bars = [];
  for (const r of records) {
    const { window_start, open: o, high: h, low: l, close: c, volume: v } = r;
    const offset = (window_start / 1e6 - open) / MINUTE;
    if (
      r.session_end_date !== day ||
      r.ticker !== ticker ||
      typeof window_start !== 'number' ||
      !Number.isInteger(offset) ||
      offset < -930 ||
      offset >= 450 ||
      ![o, h, l, c].every((p) => Number.isFinite(p) && p > 0 && Number.isSafeInteger(p * 4)) ||
      Math.min(o, c) < l ||
      Math.max(o, c) > h ||
      !Number.isSafeInteger(v) ||
      v <= 0
    )
      return null;
    bars.push([offset, o, h, l, c, v]);
    if (offset >= 0 && offset < 390) {
      cashCount++;
      volume += v;
    }
  }
  if (cashCount !== 390 || volume < 100000) return null;
  bars.sort((a, b) => a[0] - b[0]);
  if (bars.some((r, i) => i > 0 && r[0] === bars[i - 1][0])) return null;
  return { bars, volume, ticker };
}

async function api(key, path, params, request) {
  const url = new URL('https://api.massive.com/futures/v1/' + path);
  url.search = new URLSearchParams(params);
  const res = await request(url.href, {
    headers: { Authorization: 'Bearer ' + key, Accept: 'application/json' },
    signal: AbortSignal.timeout(12000),
    // The deployed Workers compatibility date supports manual redirects.
    // Reject 3xx via res.ok below without forwarding the bearer token.
    redirect: 'manual',
  });
  if (res.status === 401 || res.status === 403) throw Error('access');
  if (res.status === 429) throw Error('limited');
  if (!res.ok) throw Error('upstream');
  const body = await res.json();
  if (!['OK', 'DELAYED'].includes(body.status) || body.next_url || !Array.isArray(body.results ?? []))
    throw Error('upstream');
  return body.results ?? [];
}

export async function loadSession(day, key, request) {
  const listed = await api(
    key,
    'contracts',
    { date: day, product_code: 'NQ', active: 'true', type: 'single', limit: '100' },
    request,
  );
  const contracts = listed
    .filter(
      (c) =>
        c.product_code === 'NQ' && c.active && /^NQ[HMUZ]\d{1,2}$/.test(c.ticker) && c.last_trade_date >= day,
    )
    .sort((a, b) => a.last_trade_date.localeCompare(b.last_trade_date));
  if (!contracts.length) return null;
  // Fetch the next quarterly contract during rollover. Never splice prices.
  const count = Date.parse(contracts[0].last_trade_date) - Date.parse(day) <= 14 * DAY ? 2 : 1;
  const open = cashOpen(day);
  let best = null;
  for (const { ticker } of contracts.slice(0, count)) {
    const rows = await api(
      key,
      'aggs/' + ticker,
      {
        resolution: '1min',
        limit: '2000',
        'window_start.gte': String(open - 930 * MINUTE) + '000000',
        'window_start.lt': String(open + 450 * MINUTE) + '000000',
      },
      request,
    );
    const parsed = parseContract(day, ticker, rows);
    if (parsed && (!best || parsed.volume > best.volume)) best = parsed;
  }
  return best;
}

// One trading date per scheduled attempt, at most three requests. Prioritize
// the newest eligible session, then catch up on missed days and retry gaps.
export async function refreshMinutes(env, now = Date.now(), request = fetch) {
  const key = env.MASSIVE_API_KEY?.trim();
  if (!key) return;
  const kv = env.NQ_HISTORY;
  const index = (await kv.get('massive/index', 'json')) || {
    dates: {},
    misses: {},
    start: iso(now - 7 * DAY),
  };
  if (now < index.next) return;
  const today = Date.parse(iso(now));
  const floor = Math.max(Date.parse(index.start), today - 730 * DAY);
  let day;
  for (let ms = today; ms >= floor; ms -= DAY) {
    const weekday = new Date(ms).getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    const date = iso(ms);
    // Neither New Year's Day nor Christmas has a US cash session.
    if (date.endsWith('-01-01') || date.endsWith('-12-25')) continue;
    if (index.dates[date] || index.misses[date]?.count >= 3 || index.misses[date]?.next > now) continue;
    if (cashOpen(date) + (450 + 480 + 15) * MINUTE > now) continue;
    day = date;
    break;
  }
  if (!day) {
    // Recheck the schedule hourly. New data is never requested before
    // the end of the trading session plus the free-tier delay and buffer.
    index.next = now + 60 * MINUTE;
    await kv.put('massive/index', JSON.stringify(index));
    return;
  }
  index.checked = now;
  index.next = now + 5 * MINUTE;
  try {
    const session = await loadSession(day, key, request);
    if (session) {
      await kv.put('massive/' + day, JSON.stringify(session.bars));
      index.dates[day] = session.ticker;
      delete index.misses[day];
    } else {
      // Empty holidays, half days, sparse contracts and late data.
      index.misses[day] = { count: (index.misses[day]?.count || 0) + 1, next: now + 8 * 60 * MINUTE };
    }
    index.state = 'ready';
  } catch (err) {
    index.state = ['access', 'limited'].includes(err.message) ? err.message : 'retry';
    index.next = now + (index.state === 'access' ? 60 : 15) * MINUTE;
  }
  await kv.put('massive/index', JSON.stringify(index));
}
