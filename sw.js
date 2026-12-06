// Service worker agresif: update otomatis, tidak perlu naik versi / diubah lagi.
// HTML, JS, manifest = network-first (timeout 3 dtk -> cache). Gambar & aset = cache dulu, diperbarui di latar belakang.
const C='jw-portal',CORE=['./','index.html','manifest.webmanifest','assets/logo.webp','assets/hero.webp','assets/icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k!==C)await caches.delete(k)})()));
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r),n=fetch(r).then(x=>{c.put(r,x.clone());return x}).catch(()=>m);return m||n}));return}
 if(u.origin!==location.origin)return;
 const nav=r.mode==='navigate',fresh=nav||/\.(html|js|webmanifest)$/.test(u.pathname),key=nav?'index.html':r;
 e.respondWith((async()=>{const c=await caches.open(C);
  const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(key,x.clone());return x}).catch(()=>null);
  if(fresh){const x=await Promise.race([net,new Promise(o=>setTimeout(()=>o(null),3000))]);return x||await c.match(key)||await net||Response.error()}
  return await c.match(key)||await net||Response.error()})())});
