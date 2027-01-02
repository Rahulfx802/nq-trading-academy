// Delayed 5m observations from a public community backtest. The destination
// is the private market archive, independent of membership and study records.
export const SOURCE =
  'https://raw.githubusercontent.com/cjosh4toyotas-stack/silver-bullet-backtest/main/data/NQF-continuous.csv';
const dayMs = 86400000,
  minute = 60000;
function nyOffset(epoch) {
  const year = new Date(epoch).getUTCFullYear();
  const sunday = (month, n, hour) =>
    Date.UTC(year, month, n + ((7 - new Date(Date.UTC(year, month, n)).getUTCDay()) % 7), hour);
  return epoch >= sunday(2, 8, 7) && epoch < sunday(10, 1, 6) ? -240 : -300;
}
export function readSessions(csv, now = Date.now(), after = '2026-09-01') {
  const days = new Map();
  for (const line of csv.split('\n')) {
    if (!/^20\d\d-\d\d-\d\dT\d\d:\d[05]:00Z,/.test(line)) continue;
    const epoch = Date.parse(line.slice(0, 20));
    if (!Number.isFinite(epoch) || epoch + 5 * minute > now) continue;
    const wall = epoch + nyOffset(epoch) * minute;
    const key = new Date(wall + 360 * minute).toISOString().slice(0, 10);
    if (key <= after) continue;
    const offset = (wall - Date.parse(key)) / minute - 570;
    if (offset < -930 || offset >= 450) continue;
    const row = line.slice(21).trim().split(',').map(Number);
    const [o, h, l, c, v] = row;
    if (
      row.length !== 5 ||
      ![o, h, l, c].every((p) => p >= 1000 && p < 1000000 && Number.isInteger(p * 4)) ||
      l > Math.min(o, c) ||
      h < Math.max(o, c) ||
      !Number.isSafeInteger(v) ||
      v < 0
    )
      continue;
    if (!days.has(key)) days.set(key, []);
    days.get(key).push([offset, ...row]);
  }
  const result = {};
  for (const [day, rows] of days) {
    const weekday = new Date(day).getUTCDay();
    if (!weekday || weekday === 6 || Date.parse(day) + dayMs - 60 * minute > now) continue;
    const cash = rows.filter(([m]) => m >= 0 && m < 390);
    if (
      cash.length !== 78 ||
      cash.some(([m, , , , , v], i) => m !== i * 5 || v <= 0) ||
      rows.some(([m], i) => i > 0 && m <= rows[i - 1][0]) ||
      cash.reduce((s, r) => s + r[5], 0) < 100000
    )
      continue;
    result[day] = rows;
  }
  return result;
}
export async function refreshHistory(kv, now = Date.now(), request = fetch) {
  const meta = await kv.get('recent', 'json');
  if (!meta?.dates?.length || now - meta.checked < 6 * 3600000) return;
  let next = { ...meta, checked: now };
  try {
    const res = await request(SOURCE, {
      headers: { Range: 'bytes=-300000' },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw Error('Upstream ' + res.status);
    const raw = await res.text();
    const tail = raw.slice(-300000);
    const end = tail.trim().split('\n').at(-1);
    if (!/^20\d\d-\d\d-\d\dT\d\d:\d\d:00Z,/.test(end)) throw Error('Unexpected format');
    const last = meta.dates.at(-1);
    const cutoff = Date.parse(last) + dayMs;
    // Parse only recent unseen rows. A long backfill starts at the last
    // stored day, with up to ten new sessions committed per cycle.
    let data = tail;
    if (cutoff + 12 * dayMs < now) {
      const full =
        res.status === 206
          ? await request(SOURCE, { signal: AbortSignal.timeout(15000) }).then((r) => {
              if (!r.ok) throw Error();
              return r.text();
            })
          : raw;
      const pos = full.indexOf('\n' + last + 'T');
      if (pos >= 0) data = full.slice(pos, pos + 300000);
    }
    const start = data.indexOf('\n' + last + 'T');
    const found = readSessions(start >= 0 ? data.slice(start) : data, now, last);
    const dates = Object.keys(found).sort().slice(0, 10);
    for (const day of dates) await kv.put('day-' + day, JSON.stringify(found[day]));
    next = { dates: meta.dates.concat(dates), checked: now, ok: true, sourceDate: end.slice(0, 10) };
  } catch {
    next.ok = false;
  }
  await kv.put('recent', JSON.stringify(next));
}
