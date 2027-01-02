// Kairo: public US releases only. No journal data, secrets or external dependencies.
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
const output = process.argv[2];
if (!output) throw new Error('Supply the public snapshot path');
const merge = process.argv.includes('--merge');
function load(file) {
  try { return JSON.parse(readFileSync(file, 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; return {}; }
}
const previous = load(output);
const prior = merge ? previous.kairo || {} : previous;
const now = Date.now(), iso = new Date(now).toISOString();
const snapshot = { schema: 1, generated_at: iso, history: {}, calendar: {}, wire: {}, checked: {}, issues: {} };
const text = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]*>/g, '').replace(/&(?:nbsp|#160);/g, ' ').replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/\s+/g, ' ').trim();
const encode = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const queue = [];
function add(group, key, url, minutes, parse) {
  const old = prior[group]?.[key], last = prior.checked?.[key], age = now - Date.parse(last);
  if (old && age >= 0) {
    snapshot[group][key] = old;
    snapshot.checked[key] = last;
    if (age < minutes * 60000 && !prior.issues?.[key]) return;
  }
  queue.push(async () => {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', Accept: '*/*' },
        signal: AbortSignal.timeout(18000) });
      if (!res.ok) throw Error('HTTP ' + res.status);
      const bytes = await res.arrayBuffer();
      if (bytes.byteLength > 2500000) throw Error('Oversized response');
      const body = new TextDecoder(key.startsWith('EIA') ? 'windows-1252' : 'utf-8').decode(bytes);
      const value = parse(body, url);
      if (!value?.length) throw Error('No valid observations');
      if (group === 'history' && old && old.trim().split('\n').at(-1).slice(0,10) > value.trim().split('\n').at(-1).slice(0,10)) {
        throw Error('Lagging data');
      }
      snapshot[group][key] = value;
      snapshot.checked[key] = iso;
    } catch (e) {
      snapshot.issues[key] = /^(HTTP \d{3}|Oversized response|No valid observations|Lagging data)$/.test(e.message) ? e.message : 'Unavailable';
    }
  });
}
function csv(columns) {
  return body => {
    const [header, ...lines] = body.trim().split(/\r?\n/);
    if (header !== 'observation_date,' + columns) return;
    const width = columns.split(',').length + 1;
    const valid = lines.filter(l => {
      const fields = l.split(',');
      return fields.length === width && /^\d{4}-\d\d-\d\d$/.test(fields[0])
        && fields.slice(1).every(x => x === '' || x === '.' || /^-?\d+(\.\d+)?$/.test(x))
        && fields.slice(1).some(x => x !== '' && x !== '.');
    });
    if (valid.length < 15) return;
    return [header, ...valid.slice(-300)].join('\n');
  };
}
function ics(source) {
  return body => {
    const pairs = [];
    for (const block of body.replace(/\r?\n[ \t]/g,'').split('BEGIN:VEVENT').slice(1)) {
      if (/^STATUS:CANCELLED/m.test(block)) continue;
      const name = block.match(/^SUMMARY:(.*)/m)?.[1].replaceAll('\\,', ',').trim();
      const start = block.match(/^DTSTART([^:\n]*):(\d{8}T\d{6}Z?)/m);
      if (!name || name.length > 270 || !start) continue;
      if (source === 'bls' && !/US-Eastern|America\/New_York/.test(start[1])) continue;
      if (source === 'bea' && !start[2].endsWith('Z')) continue;
      pairs.push([name, start[2]]);
    }
    return pairs;
  };
}
function census(body) {
  const pairs = [];
  for (const [row] of body.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)) {
    const fields = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(m => text(m[1]));
    const stamp = row.match(/sorttable_customkey="(\d{8})(\d{4})"/i);
    const time = fields[2]?.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!stamp || !time || !fields[0] || fields[0].length > 200) continue;
    const hm = String(+time[1] % 12 + (time[3].toUpperCase() === 'PM' ? 12 : 0)).padStart(2, '0') + time[2];
    if (stamp[2] !== hm) continue;
    pairs.push([fields[0], stamp[1] + 'T' + hm + '00']);
  }
  return pairs;
}
function rss(body, url) {
  const rows = [];
  for (const [, , item] of body.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)) {
    const get = tag => text(item.match(new RegExp('<'+tag+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+tag+'>','i'))?.[1] || '');
    const title = get('title');
    const href = get('link') || item.match(/<link\b[^>]*\bhref=["']([^"']+)/i)?.[1];
    const at = Date.parse(get('pubDate') || get('published') || get('updated'));
    if (!title || !href || title.length > 450 || !Number.isFinite(at)) continue;
    const link = new URL(href, url);
    if (!/^(?:www\.)?(?:bls|eia)\.gov$/.test(link.hostname) || !/^https?:$/.test(link.protocol)) continue;
    link.protocol = 'https:';
    rows.push('<item><title>'+encode(title)+'</title><link>'+encode(link.href)+'</link><pubDate>'+new Date(at).toUTCString()+'</pubDate></item>');
  }
  if (rows.length) return '<rss version="2.0"><channel>'+rows.slice(0,35).join('')+'</channel></rss>';
}
const fed = 'https://fred.stlouisfed.org/graph/fredgraph.csv?id=';
const monthly = 'CPIAUCSL,CPILFESL,PCEPI,PCEPILFE,UNRATE,PAYEMS,CES0500000003';
add('history', 'economy', fed + monthly, 60, csv(monthly));
const start = new Date(now - 425 * 86400000).toISOString().slice(0, 10);
for (const id of ['WALCL','WTREGEN','RRPONTSYD','T10YIE','ICSA','DGS2','DGS10','DFII10']) {
  add('history', id, fed + id + '&cosd=' + start, 120, csv(id));
}
add('calendar', 'bls', 'https://www.bls.gov/schedule/news_release/bls.ics', 240, ics('bls'));
add('calendar', 'bea', 'https://www.bea.gov/news/schedule/ics/online-calendar-subscription.ics', 240, ics('bea'));
add('calendar', 'census', 'https://www.census.gov/economic-indicators/calendar-listview.html', 240, census);
for (const [key, path] of Object.entries({BLS:'bls_latest', 'BLS Jobs':'empsit', 'BLS CPI':'cpi'})) {
  add('wire', key, 'https://www.bls.gov/feed/'+path+'.rss', 10, rss);
}
add('wire','EIA','https://www.eia.gov/rss/todayinenergy.xml',10,rss);
add('wire','EIA Press','https://www.eia.gov/rss/press_rss.xml',10,rss);
if (!queue.length) process.exit(0);
await Promise.all(Array.from({length:4}, async()=>{ while (queue.length) await queue.shift()(); }));
console.log('Checked', Object.keys(snapshot.checked), 'Unavailable', snapshot.issues);
if (!Object.keys(snapshot.checked).length) throw Error('No data, leaving old snapshot intact');
writeFileSync(output+'.tmp', JSON.stringify(merge ? {...previous,kairo:snapshot} : snapshot)+'\n');
renameSync(output+'.tmp', output);
