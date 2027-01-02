// Called only after Access and active membership checks. Never touches account data.
export async function nqHistory(request, env, headers, owner = false) {
  const error = (status) => Response.json({ error: 'History unavailable' }, { headers, status });
  if (request.method !== 'GET') return error(405);
  const key = new URL(request.url).searchParams.get('month');
  if (key === 'minutes' || /^minute-20\d\d-\d\d-\d\d$/.test(key)) {
    if (!owner) return error(403);
    if (!env.MASSIVE_API_KEY?.trim()) {
      return key === 'minutes' ? Response.json({ state: 'off', dates: {} }, { headers }) : error(404);
    }
    try {
      if (key === 'minutes') {
        const info = await env.NQ_HISTORY.get('massive/index', 'json');
        return Response.json(
          { state: info?.state || 'pending', checked: info?.checked, dates: info?.dates || {} },
          { headers },
        );
      }
      const bars = await env.NQ_HISTORY.get('massive/' + key.slice(7), 'stream');
      return bars
        ? new Response(bars, { headers: { ...headers, 'Content-Type': 'application/json' } })
        : error(404);
    } catch {
      return error(503);
    }
  }
  if (/^(?:recent|day-20\d\d-\d\d-\d\d)$/.test(key)) {
    try {
      const data = await env.NQ_HISTORY.get(key, { type: 'stream', cacheTtl: 60 });
      return data
        ? new Response(data, { headers: { ...headers, 'Content-Type': 'application/json' } })
        : error(404);
    } catch {
      return error(503);
    }
  }
  if (!/^(?:index|(?:ext-)?20\d\d-(?:0[1-9]|1[0-2]))$/.test(key)) return error(400);
  try {
    const compressed = await env.NQ_HISTORY.get(key, { type: 'stream', cacheTtl: 3600 });
    if (!compressed) return error(404);
    return new Response(compressed.pipeThrough(new DecompressionStream('gzip')), {
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  } catch {
    return error(503);
  }
}
