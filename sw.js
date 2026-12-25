// Works offline: try the network first (to get updates), then the saved copy.
const N='tagana-uzivo-2',F=['./','manifest.json','icon-192.png','icon-512.png','pdf-font.js','jspdf.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tagana-uzivo-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const nav=e.request.mode==='navigate',key=nav?'./':e.request,net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put(key,k)))}return r});
 e.respondWith(Promise.race([net,new Promise((_,x)=>setTimeout(x,3000))]).catch(async()=>(await caches.match(key))||net))});
