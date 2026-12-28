// نسخه‌ی کامل در یک انبار «daftar-<نسخه>» است؛ نام انبار فعال در «meta» نوشته می‌شود
let act;const active=async()=>{if(act)return act;const r=await(await caches.open('meta')).match('active');return act=r?await r.text():null};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='reset')act=null});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/(files\.json|d\/[^/]*)$/.test(u.pathname))return;
 e.respondWith((async()=>{const a=await active();if(a&&await caches.has(a)){const c=await caches.open(a),k=e.request.mode==='navigate'?new URL('index.html',self.registration.scope).href:u.origin+u.pathname,r=await c.match(k);if(r)return r}return fetch(e.request)})())});
