// گرفتن، رمزگشایی و ذخیره‌ی همه‌ی فایل‌ها؛ هم صفحه‌ی ورود و هم خود برنامه از این استفاده می‌کنند
window.DAFTAR=(()=>{const base=new URL('./',location.href.split('#')[0]).href,b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),to=a=>btoa(String.fromCharCode(...a));
const norm=s=>s.normalize('NFC').replace(/[\s\u200b-\u200f\u0640\u064b-\u0652.!؟?،«»"']/g,'').replace(/ي/g,'ی').replace(/ك/g,'ک');
const imp=r=>crypto.subtle.importKey('raw',r,'AES-GCM',false,['decrypt']),dec=(k,d)=>crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},k,d.slice(12));
const list=async()=>{const q=await fetch(base+'files.json',{cache:'no-store'});if(!q.ok)throw 0;return q.json()};
async function unlock(w,L){const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(w)),'PBKDF2',false,['deriveBits']),r=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:b64(L.s),iterations:L.i},m,256));
 try{await dec(await imp(r),b64(L.c))}catch(e){return false}await (await caches.open('meta')).put('key',new Response(to(r)));return true}
async function state(){const m=await caches.open('meta'),r=await m.match('active'),k=await m.match('key'),cur=r?await r.text():null;return{m,cur,has:!!cur&&await caches.has(cur),key:k?await k.text():null}}
async function pull(L,step){const {m,cur,has,key}=await state(),k=await imp(b64(key)),nm='daftar-'+L.v;
 try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist()}catch(e){}
 const old=has?await caches.open(cur):null,neu=await caches.open(nm),F=Object.entries(L.f),tot=F.reduce((a,x)=>a+x[1][1],0),om=has?await m.match('list'):null,of=om?await om.json():{};let done=0;step(0);
 const one=async([f,[h,n,ct]])=>{const u=base+f;if(!await neu.match(u)){let x=old&&of[f]&&of[f][0]===h?await old.match(u):null,b;if(x)b=await x.arrayBuffer();
   else for(let t=0;;t++)try{const q=await fetch(base+'d/'+h+'.bin',{cache:'no-store'});if(!q.ok)throw 0;b=await dec(k,new Uint8Array(await q.arrayBuffer()));break}catch(e){if(t>2)throw e;await new Promise(z=>setTimeout(z,1500*(t+1)))}
   await neu.put(u,new Response(b,{headers:{'Content-Type':ct}}))}done+=n;step(done/tot)};
 const Q=F.slice();await Promise.all([1,2,3,4].map(async()=>{while(Q.length)await one(Q.shift())}));
 await m.put('list',new Response(JSON.stringify(L.f)));await m.put('active',new Response(nm));
 const c=navigator.serviceWorker.controller||(await navigator.serviceWorker.ready).active;c&&c.postMessage('reset')}
const clean=async cur=>{for(const k of await caches.keys())if(k.startsWith('daftar-')&&k!==cur)await caches.delete(k)};
const why=e=>e&&e.name==='QuotaExceededError'?'جای خالی دستگاه کم است.':'دانلود نیمه‌کاره ماند. دوباره که باز کنی، از همان‌جا ادامه می‌دهد.';
return{list,unlock,state,pull,clean,why,ios:'standalone'in navigator&&navigator.maxTouchPoints>1,app:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,fa:n=>String(n).replace(/\d/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x])}})();
