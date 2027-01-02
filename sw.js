if(self.registration.scope!=="https://guitar-auth-test.maxus00labs.pl/")throw new Error("Nieprawidłowy zakres workera.");
/* Public static assets only. Integrity-checked release; never cache account records or auth traffic. */
const ROOT=new URL(self.registration.scope);
const PREFIX='kq-static:'+ROOT.href+':';
const CACHE=PREFIX+"guitar-31.0.1-tuner-auth-merged-TEST";
const FILES={
  "index.html": "6364f6bdb471f59fe8f0160d814ec751b90e91cec19d4fc563b7a6e4737e456a",
  "contract.js": "cdb9a97446d1f8f7008d9d15e9689a33c6226fda2cfac139f6faf86578937ade",
  "instructions-connector.js": "7235bbf713bdcbfc11d19f940f08b383bf285aeed7043e65b0fedfe726666e94",
  "instructions-connector.css": "7589eae13c1d208bfd44b6f8d923207d7caa1371e1e4641b2d165d5c9970ed71",
  "manifest.webmanifest": "5aa809257ef9130f21c57b1b389de5a75936d85803c88e28995196200309382a",
  "icon-192.png": "f5e35d6c11143d4fc12e3a5c8a41616c8a17884da3d74461cfee6f752b817ded",
  "icon-512.png": "a8e7164a82d130eeec428873a2e4ccb4c76b67f4150a35abe087a1c577e35179",
  "accounts-entry.mjs?v=guitar-31.0.0-https-auth-stage-r5-enabled-r1": "bbf20144b578b5d574944cc8cba6bbdd1bba33a937a99f8429fc6fbcf066f723",
  "accounts-config.mjs?v=guitar-31.0.0-https-auth-stage-r5-enabled-r1": "31cb9e5009d2a11ca8587fb355cd3c910dd80fd8d74d0b685ba6e39e20467fe4",
  "accounts-v2.mjs?v=guitar-31.0.0-https-auth-stage-r5-enabled-r1": "b3bd3ed8cfde153aebf432a028dc1438ad659c0e680e9cd4e12550cf2e272245",
  "accounts-v2.css?v=guitar-31.0.0-https-auth-stage-r5-enabled-r1": "6ab3076999d2fdd34dc78d55510b0f800b946ad8426c89e9cf5bd9f2e2b017c1",
  "ai-guide.md": "27e3a53f2a937704812781ead4c045bf356dbf7505d17007c214013d0940edd9",
  "guitar-ai-import.schema.json": "f5f1624c110f0d67e95441534c460397aff6bf3c5ecf1c7ef4bc1bdd4b945885",
  "guitar-ai-example.json": "eaa1f0251ef887c6760eb1772e93b081360a8eee3f4ec4fe5fb5d3befdaf431a",
  "vendor/supabase-2.121.0.js?v=guitar-31.0.0-https-auth-stage-r5-enabled-r1": "4ec3b7e87b1e41c3b11e62ff3a5a066bb8f35cc18a9f06ea97e03ed58952b782",
  "vendor/SUPABASE-LICENSE.txt": "334dd6820e2eaeab2064e7c59001b810566728a28a41a7c1dbf69bbee17d0936"
};
const ASSETS=new Map(Object.entries(FILES).map(([name,hash])=>[new URL(name,ROOT).href,hash]));
const INDEX=new URL('index.html',ROOT).href;
async function verified(url,expected){const response=await fetch(new Request(url,{cache:'reload',credentials:'same-origin',redirect:'error'}));if(!response.ok)throw Error('Asset fetch failed');const bytes=await response.clone().arrayBuffer(),actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(actual!==expected)throw Error('Asset release mismatch');return response;}
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{await Promise.all([...ASSETS].map(async([url,hash])=>cache.put(url,await verified(url,hash))));}catch(error){await caches.delete(CACHE);throw error;}})()));
// v20 and earlier are fully inline; retain existing same-app caches until all
// tabs using the old controller close. No forced reload or skipWaiting.
self.addEventListener('activate',event=>event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||request.headers?.has('range'))return;const url=new URL(request.url);if(url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;const key=request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname)?INDEX:ASSETS.has(url.href)?url.href:null;if(!key)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(key))||verified(key,ASSETS.get(key));})());});
