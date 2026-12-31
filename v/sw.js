const C='bondlock-v1';const F=['./','index.html','setup.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bondlock-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const net=(r,ms)=>new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('slow')),ms);fetch(r).then(x=>{clearTimeout(t);ok(x)},y=>{clearTimeout(t);no(y)})});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
const key=q.mode==='navigate'&&u.pathname.startsWith(new URL('./',self.registration.scope).pathname)?new URL('./',self.registration.scope).href:u.origin+u.pathname;
e.respondWith(net(q,6000).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(key,c))}return n}).catch(()=>caches.open(C).then(x=>x.match(key)).then(m=>m||Response.error())))});