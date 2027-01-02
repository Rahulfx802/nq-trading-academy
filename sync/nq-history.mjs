// Called only after Access and active membership checks. Never touches account data.
export async function nqHistory(request, env, headers) {
  const error = (status) => Response.json({ error: 'History unavailable' }, { headers, status });
  if (request.method !== 'GET') return error(405);
  const key = new URL(request.url).searchParams.get('month');
  if (!/^(?:index|20\d\d-(?:0[1-9]|1[0-2]))$/.test(key)) return error(400);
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
