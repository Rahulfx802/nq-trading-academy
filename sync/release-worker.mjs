import {refreshMinutes} from './nq-massive.mjs'
import {refreshHistory} from './nq-feed.mjs'
import {nqHistory} from './nq-history.mjs'
var ke=Object.freeze,yt=Object.defineProperty;var Ae=(e,t)=>ke(yt(e,"raw",{value:ke(t||e.slice())}));import{WorkerEntrypoint as Bt}from"cloudflare:workers";var M=Object.freeze({nq:"NQ=F",es:"ES=F",dxy:"DX-Y.NYB",usdjpy:"USDJPY=X",eurusd:"EURUSD=X",vix:"^VIX",vxn:"^VXN",move:"^MOVE",aapl:"AAPL",msft:"MSFT",nvda:"NVDA",amzn:"AMZN",mu:"MU",avgo:"AVGO",fxi:"FXI"}),Te=Object.keys(M),re=6e4,wt=15*re,vt="https://raw.githubusercontent.com/Rahulfx802/nq-trading-academy/macro-data/macro-snapshot.json",xt="__market_refresh",Ce=(e,t)=>t===M[e]||e==="usdjpy"&&t==="JPY=X",_e=(e,t,r)=>Number.isFinite(e)&&e>0&&Number.isSafeInteger(t)&&t>1e12&&t<=r+re;async function St(e,t=fetch,r=Date.now()){if(!Object.hasOwn(M,e))throw Error("Unknown symbol");let n="https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(M[e])+"?interval=1d&range=1d",a=await t(n,{signal:AbortSignal.timeout(2500),headers:{Accept:"application/json","User-Agent":"Mozilla/5.0"}});if(!a.ok){let c=Error("HTTP "+a.status);if(a.status===429){let d=a.headers.get("Retry-After"),l=d&&Number.isFinite(Number(d))?Number(d)*1e3:Date.parse(d||"")-r;c.until=r+Math.max(wt,Number.isFinite(l)?l:0)}throw c}let o=(await a.json()).chart?.result?.[0]?.meta,s=o?.regularMarketTime*1e3,i=o?.regularMarketPrice;if(!Ce(e,o?.symbol)||!_e(i,s,r))throw Error("Invalid quote");return{value:i,observed:s}}function Et(e,t,r){let n=e?.schema===1&&e.series?.[t];if(!n||n.source!=="Yahoo Finance"||!Ce(t,n.symbol)||typeof n.as_of!="string"||!n.as_of.includes("T"))return null;let a=n.points?.at(-1)?.[1],o=Date.parse(n.as_of);return _e(a,o,r)?{value:a,observed:o}:null}var Re=async e=>(await e.prepare("SELECT id,value,observed,checked,error FROM futures_quotes").all()).results,te=e=>e.filter(t=>Object.hasOwn(M,t.id)),kt=`INSERT INTO futures_quotes(id,value,observed,checked,error) VALUES(?,?,?,?,?)
  ON CONFLICT(id) DO UPDATE SET
    value=CASE WHEN excluded.observed>=coalesce(observed,0) THEN excluded.value ELSE value END,
    observed=max(coalesce(observed,0),coalesce(excluded.observed,0)),
    checked=excluded.checked,error=excluded.error WHERE excluded.checked>=checked`;async function F(e,t=!1,r=fetch,n=Date.now()){let a=await Re(e);if(!t||!(await e.prepare(`INSERT INTO futures_quotes(id,value,observed,checked,error)
    VALUES(?,NULL,NULL,?,NULL) ON CONFLICT(id) DO UPDATE SET checked=excluded.checked
    WHERE coalesce(checked,0)<=excluded.checked-55000`).bind(xt,n).run()).meta.changes)return te(a);let s=new Map(a.map(u=>[u.id,u])),i=Math.max(0,...a.map(u=>u.error?.startsWith("Rate limited|")&&Number(u.error.split("|")[1])||0)),d=["nq","es",...Te.slice(2).sort((u,y)=>(s.get(u)?.checked||0)-(s.get(y)?.checked||0)).slice(0,3)],l=new Map,m=i,p=(async()=>{try{let u=await r(vt+"?t="+Math.floor(n/re),{signal:AbortSignal.timeout(4500)});return u.ok?await u.json():null}catch{return null}})();if(n>=m){async function u(y){try{l.set(y,{q:await St(y,r,n),error:null})}catch(h){if(h.until){m=Math.max(m,h.until);return}l.set(y,{q:null,error:String(h.message).slice(0,90)})}}await u(d[0]),n>=m&&await Promise.all(d.slice(1).map(u))}let S=await p,f=[];for(let u of Te){let y=s.get(u),h=l.get(u),b=Et(S,u,n),w=h?.q&&(!b||h.q.observed>=b.observed)?h.q:b,C=h?.q?null:n<m?"Rate limited|"+m:h?.error||"Awaiting quote poll",N=w&&w.observed>(y?.observed||0);if(!d.includes(u)&&!N)continue;let gt=d.includes(u)?n:y?.checked||0;f.push(e.prepare(kt).bind(u,w?.value??null,w?.observed??null,gt,C))}return f.length&&await e.batch(f),te(await Re(e))}var H=new TextEncoder,B=new TextDecoder,V=new TextDecoder("utf-8",{fatal:!0}),Yt=2**32;function Oe(...e){let t=e.reduce((a,{length:o})=>a+o,0),r=new Uint8Array(t),n=0;for(let a of e)r.set(a,n),n+=a.length;return r}var At=/[^\x00-\x7f]/;function I(e){if(typeof e=="string"&&e.length>=128){if(At.test(e))throw new TypeError("non-ASCII string encountered in encode()");return H.encode(e)}let t=new Uint8Array(e.length);for(let r=0;r<e.length;r++){let n=e.charCodeAt(r);if(n>127)throw new TypeError("non-ASCII string encountered in encode()");t[r]=n}return t}function Ne(e,t=!1){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(e,{alphabet:t?"base64url":"base64"});if(t){if(e.includes("+")||e.includes("/"))throw new TypeError("Invalid base64url");e=e.replace(/-/g,"+").replace(/_/g,"/")}let r=atob(e),n=new Uint8Array(r.length);for(let a=0;a<r.length;a++)n[a]=r.charCodeAt(a);return n}var x=class extends Error{static code="ERR_JOSE_GENERIC";code="ERR_JOSE_GENERIC";constructor(t,r){super(t,r),this.name=this.constructor.name,Error.captureStackTrace?.(this,this.constructor)}},T=class extends x{static code="ERR_JWT_CLAIM_VALIDATION_FAILED";code="ERR_JWT_CLAIM_VALIDATION_FAILED";claim;reason;payload;constructor(t,r,n="unspecified",a="unspecified"){super(t,{cause:{claim:n,reason:a,payload:r}}),this.claim=n,this.reason=a,this.payload=r}},P=class extends x{static code="ERR_JWT_EXPIRED";code="ERR_JWT_EXPIRED";claim;reason;payload;constructor(t,r,n="unspecified",a="unspecified"){super(t,{cause:{claim:n,reason:a,payload:r}}),this.claim=n,this.reason=a,this.payload=r}},G=class extends x{static code="ERR_JOSE_ALG_NOT_ALLOWED";code="ERR_JOSE_ALG_NOT_ALLOWED"},k=class extends x{static code="ERR_JOSE_NOT_SUPPORTED";code="ERR_JOSE_NOT_SUPPORTED"};var v=class extends x{static code="ERR_JWS_INVALID";code="ERR_JWS_INVALID"},O=class extends x{static code="ERR_JWT_INVALID";code="ERR_JWT_INVALID"};var D=class extends x{static code="ERR_JWKS_INVALID";code="ERR_JWKS_INVALID"},J=class extends x{static code="ERR_JWKS_NO_MATCHING_KEY";code="ERR_JWKS_NO_MATCHING_KEY";constructor(t="no applicable key found in the JSON Web Key Set",r){super(t,r)}},Y=class extends x{[Symbol.asyncIterator]=async function*(){};static code="ERR_JWKS_MULTIPLE_MATCHING_KEYS";code="ERR_JWKS_MULTIPLE_MATCHING_KEYS";constructor(t="multiple matching keys found in the JSON Web Key Set",r){super(t,r)}},L=class extends x{static code="ERR_JWKS_TIMEOUT";code="ERR_JWKS_TIMEOUT";constructor(t="request timed out",r){super(t,r)}},K=class extends x{static code="ERR_JWS_SIGNATURE_VERIFICATION_FAILED";code="ERR_JWS_SIGNATURE_VERIFICATION_FAILED";constructor(t="signature verification failed",r){super(t,r)}};var Tt="The input to be decoded is not correctly encoded.";function U(e){try{return Ne(typeof e=="string"?e:B.decode(e),!0)}catch(t){throw new TypeError(Tt,{cause:t})}}function _(e){if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object Object]")return!1;let t=Object.getPrototypeOf(e);return t===null||Object.getPrototypeOf(t)===null}function X(e){return _(e)&&Array.isArray(e.keys)&&Array.from(e.keys).every(_)}function Ie(...e){let t=new Set;for(let r of e)if(r)for(let n of Object.keys(r)){if(t.has(n))return!1;t.add(n)}return!0}function ne(e,t,r){try{return U(e)}catch(n){throw new r(`Failed to base64url decode the ${t}`,{cause:n})}}function De(e,t,r){try{return I(e)}catch(n){throw new r(`The ${t} is not a valid base64url string`,{cause:n})}}function Je(e,t,r){let n;try{n=JSON.parse(V.decode(U(e)))}catch(a){throw new t(r,{cause:a})}if(!_(n))throw new t(r);return n}var je={__proto__:null,b64:!0};function We(e,t){if(t!==void 0&&(!Array.isArray(t)||t.some(r=>typeof r!="string")))throw new TypeError(`"${e}" option must be an array of strings`);return t===void 0?void 0:new Set(t)}function Me(e,t,r,n,a){if(a.crit!==void 0&&n?.crit===void 0)throw new e('"crit" (Critical) Header Parameter MUST be integrity protected');if(!n||n.crit===void 0)return[];if(!Array.isArray(n.crit)||n.crit.length===0||n.crit.some(s=>typeof s!="string"||s.length===0))throw new e('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');let o=r===void 0?t:{__proto__:null,...r,...t};for(let s of n.crit){if(!(s in o))throw new k(`Extension Header Parameter "${s}" is not recognized`);if(!Object.hasOwn(a,s)||a[s]===void 0)throw new e(`Extension Header Parameter "${s}" is missing`);if(o[s]&&(!Object.hasOwn(n,s)||n[s]===void 0))throw new e(`Extension Header Parameter "${s}" MUST be integrity protected`)}return n.crit}function Pe(e,t){if(t.includes("b64")){let r=e.b64;if(typeof r!="boolean")throw new v('The "b64" (base64url-encode payload) Header Parameter must be a boolean');return r}return!0}var Rt=e=>e[Symbol.toStringTag],Ct=(e,t,r)=>{let{alg:n}=e;if(t.use!==void 0){let a=r==="sign"||r==="verify"?"sig":"enc";if(t.use!==a)throw new TypeError(`Invalid key for this operation, its "use" must be "${a}" when present`)}if(t.kty==="AKP"&&t.alg===void 0)throw new TypeError('missing "alg" (Algorithm) Parameter value');if(t.alg!==void 0&&t.alg!==n)throw new TypeError(`Invalid key for this operation, its "alg" must be "${n}" when present`);if(Array.isArray(t.key_ops)){let a=r==="encrypt"||r==="decrypt"?e.ops?.[r==="encrypt"?0:1]:r;if(a&&!t.key_ops.includes(a))throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${a}" when present`)}};async function Ke(e,t,r){let{alg:n,secret:a}=e,o=r==="decrypt"||r==="sign";if(a&&t instanceof Uint8Array)return t;let s,i;if(_(t)){if(s=jt(t),typeof s.kty!="string")throw Le(n,t,a);if(!(a?s.kty==="oct"&&typeof s.k=="string":s.kty!=="oct"&&(o?s.kty==="AKP"&&typeof s.priv=="string"||typeof s.d=="string":s.d===void 0&&s.priv===void 0)))throw new TypeError(a?'JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present':`JSON Web Key for this operation must be a ${o?"private":"public"} JWK`);if(Ct(e,s,r),s.kty==="oct")return U(s.k);if(!Object.isFrozen(t)){let{key_ops:l}=t;Array.isArray(l)&&Object.freeze(l),Object.freeze(t)}}else{if(!Nt(t))throw Le(n,t,a);let l=a?"secret":o?"private":"public";if(t.type!==l&&(a||["secret","public","private"].includes(t.type)))throw new TypeError(`${Rt(t)} instances must be of type "${l}" for the ${n} algorithm`);if(Ue(t))return t;if(i=t,i.type==="secret")return i.export()}ae||=new WeakMap;let c=t,d=ae.get(c);if(d?.[n])return d[n];if(d||ae.set(c,d={}),i&&typeof i.toCryptoKey=="function"){let l=i.type==="public",m=_t[i.asymmetricKeyDetails?.namedCurve],p=e.resolve?.({crv:m,asymmetricKeyType:i.asymmetricKeyType})??e.subtle;return d[n]=i.toCryptoKey(p,l,e.usages[l?0:1])}return s??=i.export({format:"jwk"}),s.alg=n,d[n]=await se(e,s)}var ae,_t={__proto__:null,prime256v1:"P-256",secp384r1:"P-384",secp521r1:"P-521"};var Ue=e=>{if(e?.[Symbol.toStringTag]==="CryptoKey")return!0;try{return e instanceof CryptoKey}catch{return!1}},Ot=e=>e?.[Symbol.toStringTag]==="KeyObject",Nt=e=>Ue(e)||Ot(e);function It(e,t,...r){if(r.length>2){let n=r.pop();e+=`one of type ${r.join(", ")}, or ${n}.`}else r.length===2?e+=`one of type ${r[0]} or ${r[1]}.`:e+=`of type ${r[0]}.`;return t==null?e+=` Received ${t}`:typeof t=="function"&&t.name?e+=` Received function ${t.name}`:typeof t=="object"&&t!=null&&t.constructor?.name&&(e+=` Received an instance of ${t.constructor.name}`),e}function Le(e,t,r){let n=["CryptoKey","KeyObject","JSON Web Key"];return r&&n.push("Uint8Array"),new TypeError(It(`Key for the ${e} algorithm must be `,t,...n))}var Z=(e,t="algorithm.name")=>new TypeError(`CryptoKey does not support this operation, its ${t} must be ${e}`);function Dt(e,t){if(t&&!e.usages.includes(t))throw new TypeError(`CryptoKey does not support this operation, its usages must include ${t}.`)}function $e(e,t){let{modulusLength:r}=t.algorithm;if(typeof r!="number"||r<2048)throw new TypeError(`${e} requires key modulusLength to be 2048 bits or larger`)}function Jt(e,t,r){let n=e.algorithm;if(n.name!==t.name)throw Z(t.name);if(t.hash&&n.hash?.name!==t.hash)throw Z(t.hash,"algorithm.hash");if(t.namedCurve&&n.namedCurve!==t.namedCurve)throw Z(t.namedCurve,"algorithm.namedCurve");if(t.length!==void 0&&n.length!==t.length)throw Z(t.length,"algorithm.length");Dt(e,r)}function oe(e){return{__proto__:null,...e}}function jt(e){let t=oe(e);if(t.ext!==void 0&&typeof t.ext!="boolean")throw new TypeError('"ext" (Extractable) Parameter must be a boolean');if(t.key_ops!==void 0){let r=t.key_ops,n=Array.isArray(r)?[...r]:void 0;if(!n||n.some(a=>typeof a!="string")||new Set(n).size!==n.length)throw new TypeError('"key_ops" (Key Operations) Parameter must be an array of unique strings');t.key_ops=n}return t}async function se(e,t,r){if(!e.kty.includes(t.kty))throw new k('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');let n=e.resolve?.({kty:t.kty,crv:t.crv})??e.subtle,a=!!(t.d||t.priv),o={...t,ext:r??t.ext};return o.kty!=="AKP"&&delete o.alg,delete o.use,crypto.subtle.importKey("jwk",o,n,o.ext??!a,t.key_ops??e.usages[a?1:0])}async function qe(e,t,r,n=!1){return e instanceof Uint8Array&&(e=await crypto.subtle.importKey("raw",e,t,n,[r])),Jt(e,t,r),e}function ze(e){let t={__proto__:null};for(let r in e)t[r]={...e[r],alg:r};return t}var $=[["verify"],["sign"]];function ie(e){let t={name:"HMAC",hash:`SHA-${e}`};return{kty:["oct"],secret:!0,subtle:t,signing:t,usages:$}}function j(e,t){let r={name:t?"RSA-PSS":"RSASSA-PKCS1-v1_5",hash:`SHA-${e}`};return{kty:["RSA"],subtle:r,signing:t?{...r,saltLength:t}:r,usages:$,minRsaBits:2048}}function ce(e,t){return{kty:["EC"],crv:e,rawKeyFormats:["raw"],subtle:{name:"ECDSA",namedCurve:e},signing:{name:"ECDSA",hash:`SHA-${t}`},usages:$}}function Fe(){let e={name:"Ed25519"};return{kty:["OKP"],crv:"Ed25519",rawKeyFormats:["raw"],subtle:e,signing:e,usages:$}}function de(e){let t={name:`ML-DSA-${e}`};return{kty:["AKP"],rawKeyFormats:["raw-public","raw-seed"],subtle:t,signing:t,usages:$}}var le=ze({HS256:ie(256),HS384:ie(384),HS512:ie(512),RS256:j(256),RS384:j(384),RS512:j(512),PS256:j(256,32),PS384:j(384,48),PS512:j(512,64),ES256:ce("P-256",256),ES384:ce("P-384",384),ES512:ce("P-521",512),EdDSA:Fe(),Ed25519:Fe(),"ML-DSA-44":de(44),"ML-DSA-65":de(65),"ML-DSA-87":de(87)});function He(e){let t=typeof e=="string"?le[e]:void 0;if(!t)throw new k(`alg ${e} is not supported either by JOSE or your javascript runtime`);return t}function Be(e){return[e&&We("algorithms",e.algorithms),e?.crit]}function Wt(e){return e===void 0?{}:Je(e,v,"JWS Protected Header is invalid")}function Mt(e){try{return I(e)}catch(t){throw new v("JWS Compact Serialization payload must use only ASCII characters",{cause:t})}}async function Pt(e,t,r,n,a){let{protected:o,header:s,payload:i}=e,c=a??Wt(o);if(!Ie(c,s))throw new v("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");let d={...c,...s},l=Pe(c,Me(v,je,t[1],c,d)),{alg:m}=d;if(typeof m!="string"||!m)throw new v('JWS "alg" (Algorithm) Header Parameter missing or invalid');if(t[0]&&!t[0].has(m))throw new G('"alg" (Algorithm) Header Parameter value not allowed');if(l){if(typeof i!="string")throw new v("JWS Payload must be a string")}else if(typeof i!="string"&&!(i instanceof Uint8Array))throw new v("JWS Payload must be a string or an Uint8Array instance");let p=l||typeof i!="string"?i:n(i),S=!1;typeof r=="function"&&(r=await r(structuredClone(c),structuredClone(e)),S=!0);let f=He(m),u=Oe(o!==void 0?I(o):new Uint8Array,I("."),typeof p=="string"?t[2]??=De(p,"payload",v):p),y=ne(e.signature,"signature",v),h=await Ke(f,r,"verify"),b=await qe(h,f.subtle,"verify");f.minRsaBits&&$e(f.alg,b);let w=!1;try{w=await crypto.subtle.verify(f.signing,b,y,u)}catch(N){throw new K(void 0,{cause:N})}if(!w)throw new K;let C={payload:typeof p=="string"?ne(p,"payload",v):p};return o!==void 0&&(C.protectedHeader=c),s!==void 0&&(C.unprotectedHeader=s),S?[{...C,key:h},l]:[C,l]}async function Ve(e,t,r){if(e instanceof Uint8Array&&(e=B.decode(e)),typeof e!="string")throw new v("Compact JWS must be a string or Uint8Array");let{0:n,1:a,2:o,length:s}=e.split(".");if(s!==3)throw new v("Invalid Compact JWS");return Pt({payload:a,protected:n,signature:o},t,r,Mt)}var Lt=e=>Math.floor(e.getTime()/1e3),Kt={s:1,m:60,h:3600,d:86400,w:604800,y:31557600},Ut=/^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i,W="check_failed";function pe(){throw new TypeError("Invalid time period format")}function Ge(e){typeof e!="string"&&pe();let t=Ut.exec(e);(!t||t[4]&&t[1])&&pe();let r=parseFloat(t[2]),n=Math.round(r*Kt[t[3][0].toLowerCase()]);return Number.isFinite(n)||pe(),t[1]==="-"||t[4]?.toLowerCase()==="ago"?-n:n}function ue(e,t){if(!Number.isFinite(t))throw new TypeError(`Invalid ${e} input`);return t}var Ye=e=>{let t=e.toLowerCase();return e.includes("/")?t:`application/${t}`},$t=(e,t)=>{if(typeof t=="string")t=[t];else if(!Array.isArray(t))return!1;return typeof e=="string"?t.includes(e):Array.isArray(e)?t.some(r=>typeof r=="string"&&e.includes(r)):!1};function me(e,t,r=!1){let n=e[t];if(!(n===void 0&&!r)){if(typeof n!="number")throw new T(`"${t}" claim must be a number`,e,t,"invalid");return n}}function fe(e,t){throw new T(`unexpected "${t}" claim value`,e,t,W)}function Xe(e,t,r={}){let n;try{n=JSON.parse(V.decode(t))}catch(b){throw new O("JWT Claims Set must be a top-level JSON object",{cause:b})}if(!_(n))throw new O("JWT Claims Set must be a top-level JSON object");let{typ:a}=r;if(a!==void 0&&(typeof e.typ!="string"||Ye(e.typ)!==Ye(a)))throw new T('unexpected "typ" JWT header value',n,"typ",W);let{requiredClaims:o=[],issuer:s,subject:i,audience:c,maxTokenAge:d}=r,l=[...o];d!==void 0&&l.push("iat"),c!==void 0&&l.push("aud"),i!==void 0&&l.push("sub"),s!==void 0&&l.push("iss");for(let b of new Set(l.reverse()))if(!Object.hasOwn(n,b))throw new T(`missing required "${b}" claim`,n,b,"missing");s!==void 0&&!(Array.isArray(s)?s:[s]).includes(n.iss)&&fe(n,"iss"),i!==void 0&&n.sub!==i&&fe(n,"sub"),c!==void 0&&!$t(n.aud,c)&&fe(n,"aud");let{clockTolerance:m}=r,p=0;if(typeof m=="string")p=Ge(m);else if(m!==void 0){if(typeof m!="number")throw new TypeError("Invalid clockTolerance option type");p=m}if(ue("clockTolerance option",p),p<0)throw new TypeError("Invalid clockTolerance option input");let{currentDate:S}=r,f=ue("currentDate option",Lt(S===void 0?new Date:S)),u=me(n,"iat",d!==void 0),y=me(n,"nbf");if(y!==void 0&&y>f+p)throw new T('"nbf" claim timestamp check failed',n,"nbf",W);let h=me(n,"exp");if(h!==void 0&&h<=f-p)throw new P('"exp" claim timestamp check failed',n,"exp",W);if(d!==void 0){let b=f-u,w=ue("maxTokenAge option",typeof d=="number"?d:Ge(d));if(w<0)throw new TypeError("Invalid maxTokenAge option input");if(b-p>w)throw new P('"iat" claim timestamp check failed (too far in the past)',n,"iat",W);if(b<-p)throw new T('"iat" claim timestamp check failed (it should be in the past)',n,"iat",W)}return n}async function he(e,t,r){let[n,a]=await Ve(e,Be(r),t);if(!a)throw new O("JWTs MUST NOT use unencoded payload");let o=Xe(n.protectedHeader,n.payload,r);return{...n,payload:o}}function qt(e,t,r,n){let{kty:a,key_ops:o,ext:s,kid:i,alg:c,use:d,crv:l}=e;return(s===void 0||typeof s=="boolean")&&(o===void 0||Array.isArray(o)&&o.every((m,p)=>typeof m=="string"&&o.indexOf(m)===p)&&o.includes("verify"))&&t.kty.includes(a)&&(n===void 0||typeof n=="string"&&n===i)&&(c===void 0?a!=="AKP":r===c)&&(d===void 0||d==="sig")&&(!t.crv||l===t.crv)}async function Ze(e,t,r){let n=e.get(t)||e.set(t,{}).get(t),{alg:a}=r;if(n[a]===void 0){let o=se(r,t,!0).then(s=>{if(s.type!=="public")throw new D("JSON Web Key Set members must be public keys");return n[a]=s,s}).catch(s=>{throw n[a]===o&&delete n[a],s});n[a]=o}return n[a]}function be(e){let t;try{t=structuredClone(e)}catch(a){throw new D("JSON Web Key Set malformed",{cause:a})}if(!X(t))throw new D("JSON Web Key Set malformed");let r=t.keys.map(a=>{let o=oe(a);return Array.isArray(o.key_ops)&&(o.key_ops=[...o.key_ops]),o}),n=new WeakMap;return Object.defineProperty(async(a,o)=>{let{alg:s,kid:i}={...a,...o?.header},c=typeof s=="string"?le[s]:void 0;if(!c||c.secret)throw new k('Unsupported "alg" value for a JSON Web Key Set');let d=t.keys.filter((p,S)=>qt(r[S],c,s,i)),{0:l,length:m}=d;if(!m)throw new J;if(m!==1){let p=new Y;throw p[Symbol.asyncIterator]=async function*(){for(let S of d)try{yield await Ze(n,S,c)}catch{}},p}return Ze(n,l,c)},"jwks",{value:()=>structuredClone(t)})}function zt(){return typeof WebSocketPair<"u"||typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"||typeof EdgeRuntime<"u"&&EdgeRuntime==="vercel"}var ge;(typeof navigator>"u"||!navigator.userAgent?.startsWith?.("Mozilla/5.0 "))&&(ge="jose/v6.3.1");var et=Symbol();async function Ft(e,t,r,n=fetch){let a=await n(e,{method:"GET",signal:r,redirect:"manual",headers:t}).catch(o=>{throw o.name==="TimeoutError"?new L(void 0,{cause:o}):o});if(a.status!==200)throw new x("Expected 200 OK from the JSON Web Key Set HTTP response");try{return await a.json()}catch(o){throw r.aborted?new L(void 0,{cause:o}):new x("Failed to parse the JSON Web Key Set HTTP response as JSON",{cause:o})}}var tt=Symbol();function q(e,t){return Number.isFinite(e)&&Date.now()<e+t}function Qe(e,t,r){if(Number.isNaN(e))throw new TypeError(`"${r}" option must not be NaN`);if(typeof e=="number"&&e<0)throw new TypeError(`"${r}" option must not be negative`);return typeof e=="number"?e:t}function ye(e,t){if(!(e instanceof URL))throw new TypeError("url must be an instance of URL");let r=new URL(e.href).href,n=t??{},a=n.timeoutDuration;if(typeof a=="number"&&(!Number.isInteger(a)||a<0))throw new TypeError('"timeoutDuration" option must be a non-negative integer');let o=typeof a=="number"?a:5e3,s=Qe(n.cooldownDuration,3e4,"cooldownDuration"),i=Qe(n.cacheMaxAge,6e5,"cacheMaxAge"),c=new Headers(n.headers);ge&&!c.has("User-Agent")&&c.set("User-Agent",ge),c.has("accept")||c.set("accept","application/json, application/jwk-set+json");let d=n[et],l=n[tt],m,p,S=0,f=0,u;if(l&&typeof l=="object"){let{uat:h,jwks:b}=l;q(h,i)&&X(b)&&(m=h,u=be(b))}let y=async()=>{if(p&&zt()&&(p=void 0),!p){let h=++S,b=p=Ft(r,c,AbortSignal.timeout(o),d).then(w=>{let C=be(w);if(h<=f)return;u=C;let N=Date.now();l&&(l.uat=N,l.jwks=w),m=N,f=h}).finally(()=>{p===b&&(p=void 0)})}await p};return Object.defineProperties(async(h,b)=>{(!u||!q(m,i))&&await y();try{return await u(h,b)}catch(w){if(w instanceof J&&!q(m,s))return await y(),u(h,b);throw w}},{coolingDown:{get:()=>q(m,s),enumerable:!0},fresh:{get:()=>q(m,i),enumerable:!0},reload:{value:y,enumerable:!0},reloading:{get:()=>!!p,enumerable:!0},jwks:{value:()=>u?.jwks(),enumerable:!0}})}var we=new Map;async function rt(e,{ACCESS_ISSUER:t,ACCESS_AUD:r}){if(!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(t)||!r)return;let n=e.headers.get("Cf-Access-Jwt-Assertion");if(!n||n.length>16384)return;we.has(t)||we.set(t,ye(new URL(t+"/cdn-cgi/access/certs")));let{payload:a}=await he(n,we.get(t),{issuer:t,audience:r,algorithms:["RS256"],requiredClaims:["exp","email","sub"]});if(!(a.type!=="app"||typeof a.email!="string"||a.email.length>254||!/^([^\s@]+)@([^\s@]+)$/.test(a.email)||typeof a.sub!="string"||!a.sub.trim()||a.sub.length>255))return{email:a.email.toLowerCase(),sub:a.sub}}var R={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer","Strict-Transport-Security":"max-age=31536000","Cross-Origin-Resource-Policy":"same-origin","X-Robots-Tag":"noindex, nofollow, noarchive","Permissions-Policy":"camera=(), geolocation=(), payment=(), usb=(), microphone=()","Content-Security-Policy":"default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"};function ve(e,t=!1){let r=new Headers(e.headers);for(let a of[...r.keys()])a.startsWith("access-control-")&&r.delete(a);let n=r.get("Content-Security-Policy");for(let[a,o]of Object.entries(R))r.set(a,o);return t&&r.set("Permissions-Policy",R["Permissions-Policy"].replace("microphone=()","microphone=(self)")),n&&r.get("content-type")?.startsWith("text/html")&&r.set("Content-Security-Policy",n),t&&r.get("content-type")?.includes("javascript")&&r.set("Content-Security-Policy","default-src 'none'; connect-src 'self'"),e.status===429&&!r.has("retry-after")&&r.set("Retry-After","60"),new Response(e.body,{status:e.status,headers:r,...r.get("content-encoding")==="gzip"?{encodeBody:"manual"}:{}})}function z(e,t=!1){let r=crypto.randomUUID().replaceAll("-",""),n="default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; object-src 'none'; script-src 'nonce-"+r+"'; script-src-attr 'none'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob:; manifest-src 'self'; "+(t?"connect-src 'self' blob: data:; media-src 'self' blob: data:; frame-src 'self'; worker-src 'self'":"connect-src 'self' https://raw.githubusercontent.com/Rahulfx802/nq-trading-academy/macro-data/macro-snapshot.json");return new Response(e.replace(/<script(?=>| (?:src|id|type)=)/gi,'<script nonce="'+r+'"'),{headers:{...R,"Content-Type":"text/html;charset=utf-8","Content-Security-Policy":n}})}var A=class extends Error{constructor(t=400){super("Invalid request"),this.status=t}};async function xe(e,t){if(Number(e.headers.get("Content-Length"))>t)throw new A(413);if(!e.body)throw new A;let r=e.body.getReader(),n=new TextDecoder("utf-8",{fatal:!0}),a=0,o="";try{for(;;){let{value:i,done:c}=await r.read();if(c)break;if(a+=i.byteLength,a>t)throw r.cancel().catch(()=>{}),new A(413);o+=n.decode(i,{stream:!0})}let s=JSON.parse(o+n.decode(),(i,c)=>{if(["__proto__","prototype","constructor"].includes(i)||typeof c=="number"&&!Number.isFinite(c))throw new A;return c});if(s==null)throw new A;return s}catch(s){throw s instanceof A?s:new A}}async function nt(e,t,r){let n=new URL(e.url).pathname,a=["POST","PUT"].includes(e.method),o=n==="/access/request"||a&&["/api/review","/api/fee-scan","/api/broker","/api/futures","/messages/send"].includes(n),s=o?t.SENSITIVE_LIMIT:a?t.WRITE_LIMIT:t.READ_LIMIT,i=r.sub+(o?"|"+n:"");if(!(await s.limit({key:i})).success)return new Response("Please retry later",{status:429})}function at(e){return e instanceof A?new Response("Invalid request",{status:e.status}):new Response("Temporarily unavailable",{status:503})}var ot=String.raw`
function openMemberChat({title,site,owner,request,closed,readOnly=false}){
  if(document.getElementById('desk-chat'))return
  const box=document.createElement('dialog')
  box.id='desk-chat'
  box.setAttribute('aria-labelledby','desk-title')
  box.innerHTML='<div class="dc-top"><div><small></small><h2 id="desk-title"></h2></div><button type="button" aria-label="Close messages">×</button></div><div class="dc-stream" role="log" aria-label="Messages"></div><form><textarea rows="3" required aria-label="Message" placeholder="Write a message…"></textarea><div class="dc-bottom"><span role="status"></span><button type="submit">Send message</button></div></form>'
  const style=document.createElement('style')
  style.textContent='#desk-chat{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(530px,94vw);max-width:94vw;max-height:92dvh;padding:0;border:1px solid var(--border,var(--line));border-radius:18px;box-shadow:0 20px 90px #0005;background:var(--card,var(--panel));color:var(--fg,var(--ink));font:14px/1.5 system-ui;text-align:left;overflow:auto;backdrop-filter:blur(28px)}'+
  '#desk-chat::backdrop{background:#030916aa;backdrop-filter:blur(5px)}#desk-chat .dc-top,#desk-chat .dc-bottom{display:flex;align-items:center;justify-content:space-between;gap:14px}#desk-chat .dc-top{padding:16px 20px;border-bottom:1px solid var(--border,var(--line))}#desk-chat .dc-top div{min-width:0}#desk-chat small{color:var(--primary,var(--blue));font:700 11px/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}#desk-chat h2{font:650 17px/1.4 system-ui;color:inherit;overflow-wrap:anywhere;margin:4px 0 0}'+
  '#desk-chat .dc-stream{height:min(42dvh,380px);overflow:auto;overscroll-behavior:contain;padding:18px;display:flex;flex-direction:column;gap:10px}#desk-chat article{align-self:flex-start;max-width:86%;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:13px 13px 13px 3px;padding:10px 13px;background:var(--card-2,var(--raised));border:1px solid var(--border,var(--line))}#desk-chat article.dc-mine{align-self:flex-end;border-radius:13px 13px 3px;background:color-mix(in srgb,var(--primary,var(--blue)) 16%,transparent)}#desk-chat time{display:block;font-size:11px;margin-top:4px;color:var(--muted,var(--mut))}'+
  '#desk-chat form{padding:14px 18px 18px;border-top:1px solid var(--border,var(--line))}#desk-chat textarea{box-sizing:border-box;width:100%;display:block;margin:0 0 10px;padding:11px;border-radius:10px;border:1px solid var(--border,var(--line));font:16px/1.4 system-ui;background:var(--card-2,var(--raised));color:inherit;resize:vertical}#desk-chat button{background:#285fce;border:0;border-radius:9px;color:white;padding:10px 15px;font:600 13px/1.5 system-ui;white-space:nowrap;cursor:pointer}#desk-chat .dc-top button{background:transparent;font-size:22px;padding:4px 11px;color:inherit}#desk-chat span,#desk-chat p{font-size:12px;color:var(--muted,var(--mut));margin:auto}#desk-chat button:disabled{opacity:.55}'
  box.append(style)
  const q=s=>box.querySelector(s),stream=q('.dc-stream'),draft=q('textarea'),feedback=q('span')
  q('small').textContent=site+' · Private messages'
  q('h2').textContent=title
  draft.maxLength=site==='Kairo'?2000:1500
  const submit=q('form button')
  let busy=false,after=0,rows=[],sending=false,last='',token,previous=''
  if(readOnly){draft.hidden=true;draft.style.display='none';submit.hidden=true}
  function paint(){
    const key=rows.length+'-'+(rows.at(-1)?.id||0)
    if(last===key)return
    const down=!last||sending||stream.scrollHeight-stream.scrollTop-stream.clientHeight<50
    last=key
    stream.replaceChildren(...rows.map(row=>{
      const line=document.createElement('article'),stamp=document.createElement('time')
      if((row.sender==='owner'||row.sender===1)===owner)line.className='dc-mine'
      const at=typeof row.at==='string'?row.at.replace(' ','T')+'Z':row.at*1000
      stamp.textContent=new Date(at).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})
      line.textContent=row.body
      line.append(stamp)
      return line
    }))
    if(!rows.length){
      const empty=document.createElement('p')
      empty.textContent=owner?'Start a private conversation.':'Send a question directly to the Skew admin.'
      stream.append(empty)
    }
    if(down)stream.scrollTop=stream.scrollHeight
  }
  async function update(body){
    if(busy||!box.open)return
    busy=true
    if(body){
      sending=true
      draft.disabled=submit.disabled=true
      if(body!==previous){token=crypto.randomUUID();previous=body}
      feedback.textContent='Sending…'
    }
    try{
      for(let i=0;i<8&&box.open;i++){
        const send=body&&i===0
        const data=await request(send?'send':'read',send?{body,after,nonce:token}:{after})
        if(!box.open)return
        if(send){draft.value='';previous=''}
        if(Array.isArray(data)){rows=data;break}
        if(!data.rows.length)break
        rows.push(...data.rows);after=rows.at(-1).id
      }
      paint()
      feedback.textContent=readOnly?'Read only while suspended':site+' · Private'
    }catch(e){feedback.textContent=e.message||'Unable to connect. Please retry.'}
    finally{busy=false;sending=false;draft.disabled=submit.disabled=false}
  }
  q('form').onsubmit=async e=>{
    e.preventDefault()
    if(readOnly||sending||!draft.value.trim())return
    while(busy&&box.open)await new Promise(resolve=>setTimeout(resolve,80))
    if(!sending&&draft.value.trim())update(draft.value.trim())
  }
  const close=()=>{if(!sending&&(!draft.value.trim()||confirm('Discard your unsent message?')))box.close()}
  q('.dc-top button').onclick=close
  box.oncancel=e=>{e.preventDefault();close()}
  document.body.append(box)
  box.showModal()
  const timer=setInterval(()=>{if(!document.hidden)update()},8000)
  box.onclose=()=>{clearInterval(timer);box.remove();closed?.()}
  update()
}
`;var Se=String.raw`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Skew · Member access</title><link rel="icon" href="/assets/skew.svg">
<style>
*{box-sizing:border-box} [hidden]{display:none!important}
:root{color-scheme:dark;--bg:#090f18;--panel:#101925;--raised:#162232;--line:#263649;--ink:#eff5ff;--mut:#a6b6ca;--blue:#91bcff;--green:#6cdbbb;--red:#ff989e;--gold:#edc88b;--glow:#21365b}
[data-theme=synex]{--bg:#041725;--panel:#082235;--raised:#0d3046;--line:#19445b;--blue:#70dbff;--glow:#005061}
[data-theme=glass]{--bg:#100f24;--panel:#202039c9;--raised:#323052;--line:#ffffff26;--glow:#484284;--mut:#c0c2df;--blue:#b6caff}
[data-theme=light]{color-scheme:light;--bg:#f3f6fb;--panel:#fff;--raised:#edf3fa;--line:#d9e2ee;--ink:#16243a;--mut:#51637a;--blue:#2459aa;--green:#08725b;--red:#af2335;--gold:#895713;--glow:#dae7ff}
body{margin:0;color:var(--ink);font:14px/1.5 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:radial-gradient(ellipse at 20% 0%,color-mix(in srgb,var(--glow) 42%,transparent),transparent 60%),var(--bg);min-height:100svh}
main{width:min(1200px,94%);margin:auto;padding:24px 0 60px}
section,dialog{border:1px solid var(--line);background:var(--panel);backdrop-filter:blur(24px);border-radius:15px;padding:20px;color:inherit}
header,.row,.tools,.id,.line,.brand{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
header,.row,.line{justify-content:space-between}header{margin-bottom:30px}.brand{font-weight:800;font-size:18px;letter-spacing:.14em}
.brand img{width:33px;height:33px}.tag,.pill,.email{display:inline-flex;align-items:center;border-radius:20px;font-size:12px;padding:4px 10px;letter-spacing:0;font-weight:600;color:var(--mut);background:var(--raised);max-width:100%;overflow-wrap:anywhere}
.tag,.active,.good{color:var(--green)}.pending,.suspended{color:var(--gold)}.revoked,.rejected,.danger{color:var(--red)}
.tag,.pill{background:color-mix(in srgb,currentColor 10%,transparent);border:1px solid color-mix(in srgb,currentColor 20%,transparent)}
h1,h2,p{margin:0}h1{font-size:clamp(26px,3vw,34px);letter-spacing:-.04em;line-height:1.25}h2{font-size:16px;letter-spacing:-.015em}
small,.muted,details,time{color:var(--mut);font-size:12px}.label,.columns{font-size:10.5px;letter-spacing:.11em;font-weight:700;color:var(--mut);text-transform:uppercase}.eyebrow{color:var(--gold);margin-bottom:6px}
input,select,button,textarea,a{font:inherit;font-size:13px;color:inherit;max-width:100%;border:1px solid var(--line);background:var(--raised);border-radius:8px;padding:9px 13px}
button,a,summary{cursor:pointer;font-weight:600;text-decoration:none}button:hover,a:hover{border-color:var(--blue)}button:disabled{opacity:.5;cursor:wait}
.primary{color:white;background:#285fce;border-color:#4078e4}.primary:hover{background:#346fe6}
:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
.live:before,.online:before{content:"";display:inline-block;width:6px;height:6px;border-radius:100%;background:var(--green);box-shadow:0 0 0 3px #52d8a518;margin-right:8px}
#inbox{padding:15px 20px;margin:18px 0 12px}#threads:empty:after{content:"No messages yet.";color:var(--mut);font-size:13px}
.cards{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.cards section{padding:15px 17px}.cards b{display:block;font-size:27px;font-variant-numeric:tabular-nums}.cards section:first-child{background:linear-gradient(130deg,var(--raised),var(--panel))}
details{margin:12px 0 20px}summary{width:fit-content}details p{max-width:760px;margin:7px 0}
.member,.columns{display:grid;grid-template-columns:minmax(180px,1fr) 116px 100px 150px 343px;gap:14px;align-items:center;padding:16px 10px}
.columns{background:var(--raised);border-radius:8px;margin-top:16px;padding-block:9px}.columns span:last-child{text-align:right}
.member+.member,.line{border-top:1px solid var(--line)}.line{padding:12px 0}.line:first-child{border:0}
.id{flex-wrap:nowrap;font-size:13px}.id div,.line strong,.member>*{min-width:0;overflow-wrap:anywhere}.id small{display:block;margin-top:3px;font-size:11px}.avatar{background:var(--raised);color:var(--blue);display:grid;place-items:center;width:33px;height:33px;border-radius:50%;flex:none;font-weight:700}
.member .tools{gap:6px;justify-content:flex-end}.member button{padding:6px 10px;font-size:12px}.member .pill{justify-self:start}
progress{width:100%;height:4px;display:block;margin:5px 0;appearance:none;border:none;border-radius:6px;overflow:hidden;background:var(--raised);accent-color:var(--green)}
progress::-webkit-progress-bar{background:var(--raised)}progress::-webkit-progress-value{background:var(--green)}
#history{margin-top:16px}#history h2{margin-bottom:6px}#events{max-height:320px;overflow:auto}
#notice{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--raised);border:1px solid var(--line);border-radius:10px;padding:10px 16px;z-index:10;max-width:95vw;width:max-content}#notice:empty{display:none}
body.locked{display:grid;place-items:center;background:radial-gradient(ellipse at 50% 25%,var(--glow),transparent 75%),var(--bg)}
.locked:before{content:"";position:fixed;inset:0;background:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:56px 56px;opacity:.35;mask-image:linear-gradient(black,transparent);pointer-events:none}
#gate{width:min(450px,92vw);padding:32px;text-align:center;margin:22px auto;box-shadow:0 22px 95px #0003;border-radius:22px}
#gate .brand{justify-content:center}#gate .brand img{width:40px;height:40px}#gate .label{color:var(--blue);margin:18px 0 8px}#gate h1{font-size:26px}
#gate p{color:var(--mut);margin:16px 0;font-size:14px}#gate .email{margin-top:16px}.steps{display:flex;gap:7px;margin:22px 0}
.steps span{flex:1;border-top:3px solid var(--line);padding-top:8px;font-size:12px;color:var(--mut);font-weight:600}.steps .lit{color:var(--blue);border-color:currentColor}
#gate .primary{width:100%;padding:13px;font-size:14px}#gate small{display:block;margin:12px 0}
.plain{color:var(--blue);background:none;border-color:transparent}
dialog{width:min(510px,94vw);max-height:88svh;overflow:auto;background:var(--panel)}dialog::backdrop{background:#030813a8;backdrop-filter:blur(5px)}
@media(max-width:1080px){.columns{display:none}.member{grid-template-columns:minmax(0,1fr) auto auto;padding:16px 0}.member .tools{grid-column:2/-1}.cards{gap:7px}.cards section{padding:12px}}
@media(max-width:740px){
main{padding-top:14px;width:93%}header{margin-bottom:22px}.brand{font-size:15px;gap:7px}.brand img{width:27px;height:27px}
section,#inbox{padding:14px}.tools{gap:6px}header a,button,a{font-size:12px;padding:9px}.cards{grid-template-columns:1fr 1fr}.cards section:last-child{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between}.cards b{font-size:23px}
#filter{display:grid;grid-template-columns:minmax(0,1fr) auto;width:100%}input,textarea,select{font-size:16px;min-width:0;padding:9px}
.member{grid-template-columns:minmax(0,1fr) auto;gap:10px}.member .pill{grid-area:1/2}.member .tools{grid-column:1/-1;justify-content:flex-start}.member button{min-height:38px}.member .stats{grid-area:2/1}.member .muted{max-width:105px}.member .muted:not(.online):before{content:"Last active";display:block;font-weight:600}
#gate{padding:24px 18px}#gate h1{font-size:23px}#gate .brand{font-size:18px}.line strong{flex:1}.line time{font-size:11px}
}

.site{display:inline-flex;align-items:center;gap:6px;flex:none;color:var(--blue);font-weight:700;font-size:12px}
.site:before{content:"";width:7px;height:7px;border-radius:2px;background:currentColor}
.kairo{color:var(--gold)}.source{border:1px solid var(--line);padding:5px;background:var(--panel);display:flex;gap:5px;border-radius:12px}
.source button{white-space:nowrap;flex:1;background:none;border-color:transparent;font-size:13px;padding:8px 14px}
.source [aria-pressed=true]{background:var(--raised);border-color:var(--line)}
.bar{margin:19px 0 12px}#outage{color:var(--red)}#outage:empty{display:none}
.id strong{display:block}.id .site{margin-bottom:3px}.member>*{min-width:0}
#threads{max-height:285px;overflow:auto}.preview{flex:1;min-width:0}.preview>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#events .line{display:grid;grid-template-columns:75px minmax(0,1fr) 1fr auto}
#events strong,#detail h2{overflow-wrap:anywhere}#summary p{margin:14px 0}
#detail h2{max-width:75%}.brand .plus{color:var(--mut);font-weight:400}
#metrics section{display:flex;flex-direction:column;justify-content:space-between}
#metrics small{font-size:11px}#metrics small b{display:inline;font-size:inherit}
@media(max-width:740px){.bar .tools,.source{width:100%}.bar .tools button{flex:1}.source button{padding:8px 4px}
#events .line{grid-template-columns:68px minmax(0,1fr)}#events .line time{grid-column:2}#threads time{display:none}
#metrics section:last-child{align-items:flex-start}.member .id{gap:6px}.member .avatar{display:none}}
</style></head>`,it=String.raw`'use strict'
const $=selector=>document.querySelector(selector)
let noticeTimer,working=false
const show=text=>{
  clearTimeout(noticeTimer)
  $('#notice').textContent=text
  noticeTimer=setTimeout(()=>$('#notice').textContent='',4500)
}
const warn=e=>show(e.message||'Please refresh and try again.')
`,st,ct=String.raw(st||(st=Ae([`try{document.documentElement.dataset.theme=localStorage.getItem('nq_cockpit_theme_v3')||'institutional'}catch{}
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
refresh()
setInterval(()=>{if(!document.hidden)refresh()},15000)
<\/script></body></html>`]))),dt=String.raw`${Se}
<body class="locked">
<section id="gate"><div class="brand"><img src="/assets/skew.svg" alt="">SKEW</div>
<div class="label">Private academy · By approval</div>
<h1 id="headline">Checking your access…</h1><div id="gateBody" hidden>
<div class="email" id="email"></div>
<div class="steps"><span class="lit">1 · Request</span><span id="step">2 · Approval</span><span>3 · Academy</span></div>
<p id="explain"></p><button class="primary" id="request">Request access</button>
<small id="hint"></small><button class="plain" id="check">Check status</button>
</div><a class="plain" href="/cdn-cgi/access/logout">Sign out</a></section>
<div role="status" id="notice"></div>
<script>
${it}
let me
async function api(path,body){
  const options={redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(12000)}
  if(body)Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,memberId:me.uid,email:me.email})})
  const r=await fetch(path,options)
  if(r.type==='opaqueredirect'||r.status===403){location.replace('/');throw Error('Checking your session…')}
  if(!r.ok)throw Error(r.status===409?'Status changed. Refreshing…':r.status===429?'Please wait a minute before sending more.':'Connection failed. Retrying…')
  return r.json()
}
function gate(){
  const pending=me.status==='pending', retry=me.status==='rejected'
  const requestable=me.status==='new'||retry
  $('#email').textContent=me.email
  $('#gateBody').hidden=false
  $('#step').classList.toggle('lit',!requestable)
  $('#headline').textContent=({new:'Request access to Skew',pending:'Awaiting owner approval',rejected:'Request declined',suspended:'Access suspended',revoked:'Access revoked'})[me.status]
  $('#explain').textContent=requestable?'Send your verified email to the academy owner for approval. The owner can see your lesson and quiz counts. Your notes stay private.':pending?'Your request is with the academy owner. Skew will open automatically once you’re approved.':'The owner must reinstate your access before you can return to the academy.'
  $('#request').hidden=!requestable
  $('#request').textContent=retry?'Request again':'Request access'
  $('#hint').textContent=pending?'✓ Access requested · Checking every 15 seconds':requestable?'Already approved with another email? Sign out to switch.':'Check again after contacting the owner.'
  $('#check').hidden=requestable
}
$('#request').onclick=async()=>{
  $('#request').disabled=true
  try{await api('/access/request',{})}catch(e){warn(e)}finally{$('#request').disabled=false;await refresh()}
}

async function refresh(){
  if(working)return
  working=true
  try{
    me=await api('/access/status')
    if(me.status==='active')return location.replace('/'+location.hash)
    gate()
  }catch(e){warn(e)}finally{working=false}
}
$('#check').onclick=refresh
${ct}`;function Ee(e){let t=e==="kairo";return String.raw`${t?Se.replace('<link rel="icon" href="/assets/skew.svg">',"").replace("Skew \xB7 Member access","Kairo \xB7 Member access"):Se}
<body><main>
<header><div class="brand"><span class="kairo">KAIRO</span><span class="plus">+</span><span style="color:var(--blue)">SKEW</span><span class="tag">Admin</span></div>
<div class="tools"><a href="/">← ${t?"Journal":"Academy"}</a><a href="/cdn-cgi/access/logout">Sign out</a></div></header>
<div id="admin">
<div class="row"><div><div class="label eyebrow">Administration</div><h1>Member access</h1></div>
<div class="tools"><span class="email live" id="refreshTime">Connecting…</span><button id="refresh">Refresh</button></div></div>

<div class="row bar"><div class="source" role="group" aria-label="Filter by site">
<button data-site="all" aria-pressed="true">Both sites</button><button data-site="kairo" aria-pressed="false">Kairo</button><button data-site="skew" aria-pressed="false">Skew</button>
</div><div class="tools"><button id="inviteK">Copy Kairo link</button><button id="inviteS">Copy Skew link</button></div></div>
<p id="outage" role="alert"></p>
<div class="cards" id="metrics"></div>
<section id="inbox"><h2>Messages</h2><div id="threads"></div></section>
<details><summary>How access and counters work</summary><p>Approval applies only to the site shown. Each membership counts separately, even when the email is the same. Online means active within two minutes. Each site records its own views. Suspended and revoked accounts retain saved data until deleted.</p>
<p id="quota"></p><a id="journalTools" style="display:inline-block">Kairo journal tools</a></details>
<section><div class="row"><h2 id="count">Members</h2><div class="tools" id="filter">
<input type="search" id="search" aria-label="Search by email" placeholder="Search by email">
<select id="status" aria-label="Filter by status"><option value="">All statuses</option><option value="pending">Pending</option><option value="active">Approved</option><option value="rejected">Rejected</option><option value="suspended">Suspended</option><option value="revoked">Revoked</option></select></div></div>
<div class="columns"><span>Member</span><span>Last active</span><span>Status</span><span>Usage & progress</span><span>Actions</span></div><div id="members"></div></section>
<section id="history"><h2>Activity history</h2><div id="events"></div></section>
</div>
</main>
<dialog id="detail"><form method="dialog"><div class="row"><h2></h2><button>Close</button></div><div id="summary"></div></form></dialog>
<div role="status" id="notice"></div>
<script>
${it}
${ot}
const node=(tag,text,cls)=>{
  const el=document.createElement(tag)
  if(text!=null)el.textContent=text
  if(cls)el.className=cls
  return el
}
const button=(label,action,cls)=>{
  const el=node('button',label,cls)
  el.onclick=async()=>{el.disabled=true;try{await action()}catch(e){warn(e)}finally{el.disabled=false}}
  return el
}
const date=t=>t?new Date(t*1000).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):'—'
const labels={new:'New',requested:'Access requested',pending:'Pending',active:'Approved',suspended:'Suspended',revoked:'Revoked',rejected:'Rejected',deleted:'Deleted'}
const sites={kairo:'Kairo',skew:'Skew'}
const links={kairo:'https://nq-journal.kairofx.workers.dev/',skew:'https://nq-trading-academy.kairofx.workers.dev/'}
const cache={}
let selected='all',data,again=false
const tag=s=>node('span',sites[s],'site '+s)
const stamp=s=>s?Date.parse(s.replace(' ','T')+'Z')/1000:0
const accessible=m=>m.status==='active'||m.site==='kairo'&&m.status==='suspended'
const online=m=>m.status==='active'&&m.seen&&Date.now()/1000-m.seen<120
async function api(site,op,fields={}){
  const r=await fetch('/admin/hub',{method:'POST',redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(12000),
    headers:{'Content-Type':'application/json'},body:JSON.stringify({...fields,site,op})})
  if(r.type==='opaqueredirect'){location.reload();throw Error('Sign in again')}
  if(!r.ok)throw Error(sites[site]+' · '+(r.status===409?'Status changed or no slots available. Refresh and check.':r.status===429?'Please wait before retrying.':'Could not complete the request. Refresh and retry.'))
  return r.json()
}
async function load(site){
  const x=await api(site,'list')
  if(!Array.isArray(x.members)||!Array.isArray(x.events))throw Error('Unavailable')
  const k=site==='kairo'
  const members=x.members.map(m=>({...m,site,...(k?{seen:stamp(m.lastSeen),created:stamp(m.created),latest:stamp(m.lastAt)}:{})}))
  const events=x.events.map(e=>({...e,site,at:k?stamp(e.at):e.at}))
  const views=k?x.totals.siteViews||0:members.reduce((n,m)=>n+m.views,0)
  return {members,events,views,open:x.open}
}
function render(){
  const current=Object.keys(sites).filter(s=>selected==='all'||selected===s)
  const live=current.filter(s=>cache[s])
  const members=live.flatMap(s=>cache[s].members).sort((a,b)=>(b.status==='pending')-(a.status==='pending')||b.created-a.created)
  const events=live.flatMap(s=>cache[s].events).sort((a,b)=>b.at-a.at)
  data={members}
  const values=[
    ['Pending requests',x=>x.members.filter(m=>m.status==='pending').length,'pending'],
    ['Unread messages',x=>x.members.filter(accessible).reduce((n,m)=>n+m.unread,0),''],
    ['Online now',x=>x.members.filter(online).length,'good'],
    ['Approved',x=>x.members.filter(m=>m.status==='active').length,''],
    ['Site views',x=>x.views,'']
  ]
  $('#metrics').replaceChildren(...values.map(([label,get,cls])=>{
    const el=node('section'),total=live.reduce((n,s)=>n+get(cache[s]),0)
    el.append(node('span',label,'label'),node('b',live.length?total.toLocaleString():'—',cls),
      node('small',current.map(s=>sites[s]+' '+(cache[s]?get(cache[s]).toLocaleString():'—')).join('   ·   ')))
    return el
  }))
  const needs=Object.values(cache).flatMap(x=>x.members).reduce((n,m)=>n+(m.status==='pending'?1:0)+(accessible(m)?m.unread:0),0)
  document.title=(needs?'('+needs+') ':'')+'Kairo + Skew · Member access'
  const slots=cache.kairo?.members.filter(m=>['active','suspended'].includes(m.status)||m.rev||m.assetBytes).length
  $('#quota').textContent=slots==null?'Kairo unavailable':'Kairo · '+slots+' / 10 guest slots in use · 12 MB records, 270 MB attachments and 25 bot messages daily per guest.'
  const contacts=members.filter(m=>m.latest&&accessible(m)).sort((a,b)=>!!b.unread-!!a.unread||b.latest-a.latest)
  $('#threads').replaceChildren(...contacts.map(m=>{
    const line=node('div',null,'line'),preview=node('div',null,'preview')
    const fromMe=m.lastSender===1||m.lastSender==='owner'
    preview.append(node('strong',m.email),node('small',(fromMe?'You · ':'')+(m.lastBody||'')))
    line.append(tag(m.site),preview,node('time',date(m.latest)),button(m.unread?m.unread+' unread · Open':m.status==='active'?'Reply':'Read',()=>openThread(m),m.unread?'good':''))
    return line
  }))
  $('#events').replaceChildren(...events.map(e=>{
    const line=node('div',null,'line')
    line.append(tag(e.site),node('strong',e.email||(e.site==='kairo'?'Owner':'Deleted member')),node('span',labels[e.action]||e.action),node('time',date(e.at)))
    return line
  }))
  if(!events.length)$('#events').append(node('small','Activity will appear here.'))
  renderMembers()
}
function renderMembers(){
  if(!data)return
  const filter=$('#search').value.trim().toLowerCase(),status=$('#status').value
  const list=data.members.filter(m=>m.email.includes(filter)&&(!status||m.status===status))
  $('#count').textContent='Members · '+list.length
  $('#members').replaceChildren(...list.map(m=>{
    const row=node('div',null,'member'),id=node('div',null,'id'),name=node('div')
    name.append(tag(m.site),node('strong',m.email),node('small','Joined '+date(m.created)))
    id.append(node('span',m.email[0].toUpperCase(),'avatar'),name)
    const stats=node('div',null,'stats'),bar=node('progress')
    if(m.site==='kairo'){
      bar.max=12000000;bar.value=m.journalBytes;bar.setAttribute('aria-label','Journal storage')
      stats.append(node('small',(m.journalBytes/1e6).toFixed(2)+' / 12 MB'),bar,node('small',m.calls+' / 25 bot messages'))
    }else{
      bar.max=88;bar.value=m.lessons;bar.setAttribute('aria-label','Lessons completed')
      stats.append(node('small',m.lessons+' / 88 lessons'),bar,node('small',m.quizzes+' quizzes'))
    }
    const tools=node('div',null,'tools')
    tools.append(button('View',()=>detail(m)))
    if(m.status==='active')tools.append(button('Message',()=>openThread(m)))
    const options={pending:['Approve','Reject'],active:['Suspend','Revoke'],rejected:['Reinstate','Delete'],suspended:['Reinstate','Revoke','Delete'],revoked:['Reinstate','Delete']}
    for(const label of options[m.status])tools.append(button(label,()=>change(m,label),/Approve|Reinstate/.test(label)?'good':'danger'))
    row.append(id,node('div',online(m)?'Online':date(m.seen),online(m)?'online muted':'muted'),node('span',labels[m.status],'pill '+m.status),stats,tools)
    return row
  }))
  if(!list.length)$('#members').append(node('p',data.members.length?'No matching members.':'No members yet. Share the site link to invite someone.','line muted'))
}
function detail(m){
  $('#detail h2').textContent=m.email
  const stats=m.site==='skew'?[m.views+' academy views',m.lessons+' of 88 lessons completed · '+m.quizzes+' quizzes attempted']:
    [(m.assetBytes/1e6).toFixed(2)+' / 270 MB attachments',(m.journalBytes/1e6).toFixed(2)+' / 12 MB records',m.calls+' / 25 bot messages today']
  $('#summary').replaceChildren(tag(m.site),...[labels[m.status]+' · Requested '+date(m.created),'Last active · '+date(m.seen),...stats].map(s=>node('p',s)))
  if(m.site==='kairo'&&accessible(m)){
    const a=node('a','Open read-only journal')
    a.href=links.kairo+'admin?journal='+encodeURIComponent(m.uid)
    $('#summary').append(a)
  }
  $('#detail').showModal()
}
async function change(m,label){
  const action=label.toLowerCase(),body={uid:m.uid,version:m.version,action,from:m.status,memberEmail:m.email}
  if(action==='delete'){
    body.confirm=prompt('Permanently delete '+m.email+' and all their '+sites[m.site]+' data and messages? Type CONFIRM to delete.')
    if(body.confirm!=='CONFIRM')return
  }else if(!confirm(label+' '+sites[m.site]+' access for '+m.email+'?'))return
  try{await api(m.site,action==='delete'?'delete':'change',body);show(sites[m.site]+' membership updated')}finally{await refresh()}
}
function openThread(m){
  openMemberChat({title:m.email,site:sites[m.site],owner:true,readOnly:m.status!=='active',closed:refresh,
    request:(op,fields)=>api(m.site,op,{...fields,uid:m.uid})})
}
async function refresh(){
  if(working){again=true;return}
  working=true
  try{
    const errors=[]
    await Promise.all(Object.keys(sites).map(async s=>{
      try{cache[s]=await load(s)}catch{delete cache[s];errors.push(sites[s])}
    }))
    $('#refreshTime').textContent=errors.length?'Retrying…':'Auto · 15s'
    $('#outage').textContent=errors.length?errors.join(' and ')+' unavailable. Counts exclude unavailable sites. Refresh or sign in again.':''
    render()
  }finally{working=false;if(again){again=false;refresh()}}
}
for(const b of document.querySelectorAll('[data-site]'))b.onclick=()=>{
  selected=b.dataset.site
  for(const t of document.querySelectorAll('[data-site]'))t.setAttribute('aria-pressed',String(t===b))
  render()
}
for(const site of Object.keys(sites))$('#invite'+sites[site][0]).onclick=async()=>{
  try{await navigator.clipboard.writeText(links[site]);show(sites[site]+' invite link copied')}catch{prompt('Copy the '+sites[site]+' link',links[site])}
}
$('#journalTools').href=links.kairo+'admin?local'
$('#search').oninput=renderMembers
$('#status').onchange=renderMembers
$('#refresh').onclick=refresh
${ct}`}var Ht=/^(nq_desk_v1|nq_cockpit_(done_v[23]|chk_v2|best_v2)|nq_lab_(bookmarks|recent|quiz|days)|nq_p3_(notes|quiz_history|flashcards|fc_history|goals|flash_reset_backup))$/;async function Q(e,t,r,n=t){if(r===void 0){let d=await e.prepare("SELECT rev,data FROM learning WHERE email=?").bind(n).first();return{email:t,rev:d?.rev??0,data:JSON.parse(d?.data??"{}")}}let{rev:a,data:o}=r;if(r.email!==t)return{status:403};if(!Number.isSafeInteger(a)||a<0||!o||typeof o!="object"||Array.isArray(o)||Object.keys(o).some(d=>!Ht.test(d)))return{status:400};let s=JSON.stringify(o);return(await(a===0?e.prepare("INSERT OR IGNORE INTO learning(email,rev,data) VALUES(?,1,?)").bind(n,s):e.prepare("UPDATE learning SET previous=data,data=?,rev=rev+1 WHERE email=? AND rev=?").bind(s,n,a)).run()).meta.changes===1?{status:200,rev:a+1}:{status:409}}var E=(e,t=200)=>Response.json(e,{status:t,headers:R}),g=(e=403)=>E({error:"Access unavailable"},e),lt={approve:["active","pending"],reject:["rejected","pending"],suspend:["suspended","active"],revoke:["revoked","active","suspended"],reinstate:["active","suspended","revoked","rejected"]};async function ut(e){let{results:t}=await e.prepare(`SELECT m.uid,m.email,m.status,m.version,m.created,m.seen,m.views,
    (SELECT count(*) FROM json_each(l.data,'$.nq_cockpit_done_v3') WHERE type='true') AS lessons,
    (SELECT count(*) FROM json_each(l.data,'$.nq_lab_quiz') WHERE type='object') AS quizzes,
    (SELECT count(*) FROM skew_messages WHERE uid=m.uid AND sender='guest' AND unread=1) AS unread,
    (SELECT substr(body,1,120) FROM skew_messages WHERE uid=m.uid ORDER BY id DESC LIMIT 1) AS lastBody,
    (SELECT sender FROM skew_messages WHERE uid=m.uid ORDER BY id DESC LIMIT 1) AS lastSender,
    (SELECT at FROM skew_messages WHERE uid=m.uid ORDER BY id DESC LIMIT 1) AS latest
    FROM skew_members m LEFT JOIN learning l ON l.email='member:'||m.uid
    WHERE m.uid!='owner' ORDER BY m.status='pending' DESC,m.created DESC`).all(),{results:r}=await e.prepare(`SELECT e.action,e.at,m.email FROM skew_events e
    LEFT JOIN skew_members m ON m.uid=e.uid ORDER BY e.id DESC LIMIT 60`).all(),{lifetime:n}=await e.prepare("SELECT count(*) AS lifetime FROM skew_events WHERE action='requested'").first();return E({members:t,events:r,lifetime:n,now:Math.floor(Date.now()/1e3)})}async function mt(e,t,r){if(typeof r.uid!="string"||r.uid==="owner"||!Number.isSafeInteger(r.version))return g();let n;if(t==="/admin/delete"){if(r.confirm!=="CONFIRM")return g();n=e.prepare("DELETE FROM skew_members WHERE uid=? AND version=? AND status IN ('rejected','revoked','suspended')").bind(r.uid,r.version)}else{if(typeof r.action!="string"||!Object.hasOwn(lt,r.action))return g(400);let[a,...o]=lt[r.action];n=e.prepare(`UPDATE skew_members SET status=?, version=version+1 WHERE uid=? AND version=? AND status IN (${o.map(()=>"?")})`).bind(a,r.uid,r.version,...o)}return(await n.run()).meta.changes===1?E({ok:!0}):g(409)}async function ft(e,t,r,n,a){let o=t?a.uid:r.uid,s=t?"owner":"guest";if(typeof o!="string"||o==="owner"||!await e.prepare("SELECT 1 FROM skew_members WHERE uid=? AND status='active'").bind(o).first())return g();if(n==="/messages/send"){let c=typeof a.body=="string"&&a.body.trim();if(!c||c.length>1500||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(c))return g(400);if(!(await e.prepare(`INSERT INTO skew_messages(uid,sender,body) SELECT uid,?,? FROM skew_members
      WHERE uid=? AND status='active' AND (SELECT count(*) FROM skew_messages WHERE uid=? AND sender=? AND at>unixepoch()-60)<12`).bind(s,c,o,o,s).run()).meta.changes)return g(429)}let{results:i}=await e.prepare("SELECT id,sender,body,at FROM skew_messages WHERE uid=? ORDER BY id DESC LIMIT 100").bind(o).all();return i.length&&await e.prepare("UPDATE skew_messages SET unread=0 WHERE uid=? AND sender<>? AND unread=1 AND id<=?").bind(o,s,i[0].id).run(),E(i.reverse())}async function ee(e,t,r){if(!t||!await e.prepare("SELECT 1 FROM skew_members WHERE uid='owner' AND status='active' AND email=?").bind(t).first()||r?.site!=="skew")return g();let n=r.op;return n==="panel"?z(Ee("kairo")):n==="list"?ut(e):n==="change"||n==="delete"?mt(e,"/admin/"+n,r):n==="send"||n==="read"?ft(e,!0,null,"/messages/"+n,r):g()}async function ht(e,t,{email:r,sub:n}){let a=new URL(e.url),o=a.pathname,s=e.method,i=t.DB,c=s==="POST";if(!["GET","HEAD","POST","PUT"].includes(s))return g(405);if((c||s==="PUT")&&e.headers.get("Origin")!==a.origin)return g();let d=await i.prepare("SELECT uid,status,subject FROM skew_members WHERE email=?").bind(r).first(),l=d?.uid==="owner"&&d.status==="active";if(d&&!l&&d.subject!==n)return g();let m=d?.status==="active",p=d?.uid,S={email:r,owner:l,uid:p,status:d?.status||"new"};if(o==="/access/status"&&s==="GET")return E(S);if(o.startsWith("/admin")&&!l)return g(404);let f={};if(c&&o!=="/api/futures"){if(e.headers.get("Content-Type")!=="application/json")return g();if(f=await xe(e,4e4),typeof f!="object"||Array.isArray(f))return g(400);if(o==="/admin/hub"&&l)return f?.site==="kairo"?t.JOURNAL.dispatch(r,f):f?.op==="panel"?g():ee(i,r,f);if(!f||f.email!==r||f.memberId!==p)return g()}if(o==="/access/request"&&c){if(!d)await i.prepare("INSERT OR IGNORE INTO skew_members(uid,email,subject,status,seen) VALUES(?,?,?,'pending',unixepoch())").bind(crypto.randomUUID(),r,n).run();else if(d.status==="rejected")await i.prepare("UPDATE skew_members SET status='pending',version=version+1,seen=unixepoch() WHERE uid=? AND status='rejected'").bind(p).run();else return g(409);return E({ok:!0})}if(!m)return s==="GET"&&["/","/index.html","/messages"].includes(o)?z(dt):s==="GET"&&o==="/assets/skew.svg"?pt(await t.ASSETS.fetch(e)):g();if(o==="/admin"&&s==="GET"&&l)return z(Ee("skew"));if(o==="/messages"&&s==="GET")return new Response(null,{status:302,headers:{...R,Location:l?"/admin":"/?messages=open"}});if(o==="/admin/read"&&s==="GET")return ut(i);if(c&&["/admin/change","/admin/delete"].includes(o))return mt(i,o,f);if(c&&["/messages/read","/messages/send"].includes(o))return ft(i,l,d,o,f);if(o==="/access/presence"&&c){await i.prepare("UPDATE skew_members SET seen=unixepoch(),views=views+? WHERE uid=? AND status='active'").bind(f.visit===!0?1:0,p).run(),!l&&f.visit===!0&&await i.prepare(`INSERT INTO skew_events(uid,action)
      SELECT uid,'Academy opened' FROM skew_members WHERE uid=? AND status='active'
      AND NOT EXISTS(SELECT 1 FROM skew_events WHERE uid=? AND action='Academy opened' AND at>unixepoch()-120)`).bind(p,p).run();let{unread:b}=await(l?i.prepare("SELECT count(*) AS unread FROM skew_messages JOIN skew_members USING(uid) WHERE sender='guest' AND unread=1 AND status='active'"):i.prepare("SELECT count(*) AS unread FROM skew_messages WHERE uid=? AND sender='owner' AND unread=1").bind(p)).first();return E({unread:b})}if(o==="/api/nq-history")return nqHistory(e,t,R,l);if(o==="/api/futures"){if(!c&&s!=="GET")return g(405);if(c&&e.body)return g(400);try{return E(await F(i,c))}catch{return E({error:"Quotes unavailable"},503)}}let u=l?r:"member:"+p;if(o==="/api/progress"){if(s==="GET")return E(await Q(i,r,void 0,u));if(s!=="PUT")return g(405);if(e.headers.get("Content-Type")!=="application/json")return g();let b=await xe(e,36e5);if(JSON.stringify(b).length>9e5)return g(413);if(!b||b.memberId!==p)return g();let w=await Q(i,r,b,u);return E(w,w.status)}if(!["GET","HEAD"].includes(s))return g(405);if(!/^\/(?:index\.html|[\w-]+\.(?:css|js)|macro-bootstrap\.json|lessons\/[\w-]+\.js|assets\/(?:images\/)?[\w.-]+\.(?:jpg|svg|png|webmanifest))?$/.test(o))return g(404);let y=await t.ASSETS.fetch(e);if(!y.ok||!y.headers.get("content-type")?.includes("text/html"))return pt(y);let h=await Q(i,r,void 0,u);return h.memberId=p,h.owner=l,l&&(h.adminPath="/admin"),h.storageKey=u,h.migrate=l&&r===t.MIGRATION_EMAIL?.trim().toLowerCase(),z((await y.text()).replace("<!--ACADEMY_STATE-->",()=>'<script type="application/json" id="academy-state">'+JSON.stringify(h).replaceAll("<","\\u003c")+"<\/script>"))}function pt(e){let t=new Response(e.body,e);for(let[r,n]of Object.entries(R))t.headers.set(r,n);return t}var rn={async scheduled(e,t,ctx){ctx.waitUntil(refreshHistory(t.NQ_HISTORY));if(t.MASSIVE_API_KEY&&new Date(e.scheduledTime).getUTCMinutes()%5===0)ctx.waitUntil(refreshMinutes(t,e.scheduledTime));await F(t.DB,!0)},async fetch(e,t){let r=await rt(e,t).catch(()=>null);if(!r)return new Response("Skew sign-in required. Check Cloudflare Access for this address and sign in again.",{status:403,headers:R});try{let n=await nt(e,t,r)||await ht(e,t,r);return ve(n)}catch(n){return ve(at(n))}}},bt=class extends Bt{async dispatch(t,r){return ee(this.env.DB,t,r)}async panel(t){return ee(this.env.DB,t,{site:"skew",op:"panel"})}};export{bt as AcademyDesk,rn as default};
