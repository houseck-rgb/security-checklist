const C='security-checklist-v1',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('security-checklist-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* 인터넷이 되면 항상 새 파일, 안 되면 저장해 둔 파일 */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok&&!x.redirected){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,y)))}return x}).catch(async()=>await caches.match(r.mode==='navigate'?'./':r)||Response.error()))});
