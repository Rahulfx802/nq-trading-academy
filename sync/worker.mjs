import {WorkerEntrypoint} from 'cloudflare:workers'
import {futures} from './futures.mjs'
import {createRemoteJWKSet, jwtVerify} from 'jose'
import {serve,headers,academyTask} from './membership.mjs'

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
  if (payload.type === 'app' && typeof payload.email === 'string' && payload.email.includes('@') && typeof payload.sub==='string' && payload.sub)
    return {email:payload.email.trim().toLowerCase(),sub:payload.sub}
}

export default {
  async scheduled(event,env){await futures(env.DB,true)},
  async fetch(request, env) {
    const who = await identity(request,env).catch(()=>null)
    if (!who) return new Response('Skew sign-in required. Check Cloudflare Access for this address and sign in again.',{status:403,headers})
    try {return await serve(request,env,who)} catch {
      return new Response('Progress service unavailable. Refresh to retry. Your saved data has not been reset.',{status:503,headers})
    }
  }
}

// Named service binding only. Public traffic always enters through the JWT check above.
export class AcademyDesk extends WorkerEntrypoint {
  async dispatch(email,task){
    return academyTask(this.env.DB,email,task)
  }
  async panel(email){
    return academyTask(this.env.DB,email,{site:'skew',op:'panel'})
  }
}
