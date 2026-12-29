import {futures} from './futures.mjs'
import {createRemoteJWKSet, jwtVerify} from 'jose'
import {profile} from './profile.mjs'

const providers = new Map()
async function identity(request, env) {
  const issuer = env.ACCESS_ISSUER
  if (!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer) || !env.ACCESS_AUD) return
  const token = request.headers.get('Cf-Access-Jwt-Assertion')
  if (!token) return
  if (!providers.has(issuer)) providers.set(issuer, createRemoteJWKSet(new URL(issuer + '/cdn-cgi/access/certs')))
  const {payload} = await jwtVerify(token, providers.get(issuer), {
    issuer, audience:env.ACCESS_AUD, algorithms:['RS256'], requiredClaims:['exp','email','sub']
  })
  if (payload.type === 'app' && typeof payload.email === 'string' && payload.email.includes('@'))
    return payload.email.trim().toLowerCase()
}

const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
export default {
  async scheduled(event,env){await futures(env.DB,true)},
  async fetch(request, env) {
    const email = await identity(request,env).catch(()=>null)
    if (!email) return new Response('Academy sign-in required. Check Cloudflare Access for this address and sign in again.',{status:403,headers})
    const url = new URL(request.url)
    try {
      if(url.pathname==='/api/futures'){
        const manual=request.method==='POST'
        if(manual && request.headers.get('Origin')!==url.origin)return new Response(null,{status:403,headers})
        if(!manual && request.method!=='GET')return new Response(null,{status:405,headers})
        try{return Response.json(await futures(env.DB,manual),{headers})}
        catch{return Response.json({error:'Quotes unavailable'},{status:503,headers})}
      }
      if (url.pathname === '/api/progress') {
        if (request.method === 'PUT') {
          if (request.headers.get('Origin') !== url.origin || request.headers.get('Content-Type') !== 'application/json')
            return new Response(null,{status:403,headers})
          const raw = await request.text()
          if (raw.length > 900000) return new Response(null,{status:413,headers})
          const result = await profile(env.DB,email,JSON.parse(raw))
          return Response.json(result,{status:result.status,headers})
        }
        if (request.method === 'GET') return Response.json(await profile(env.DB,email),{headers})
        return new Response(null,{status:405,headers})
      }
      const asset = await env.ASSETS.fetch(request)
      if (!asset.ok || !asset.headers.get('content-type')?.includes('text/html')) return asset
      const state = await profile(env.DB,email)
      state.migrate = email === env.MIGRATION_EMAIL?.trim().toLowerCase()
      const html = (await asset.text()).replace('<!--ACADEMY_STATE-->', () =>
        '<script type="application/json" id="academy-state">'+JSON.stringify(state).replaceAll('<','\\u003c')+'</script>')
      return new Response(html,{headers:{...headers,'Content-Type':'text/html;charset=utf-8'}})
    } catch {
      return new Response('Progress service unavailable. Refresh to retry. Your saved data has not been reset.',{status:503,headers})
    }
  }
}
