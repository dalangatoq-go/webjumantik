const CACHE='jumantik-public-v2';
const CORE=[
 './','./index.html','./public-data.js','./manifest.webmanifest',
 './assets/logo.webp','./assets/hero.webp','./assets/icon-192.png',
 './assets/icon-512.png','./assets/icon-maskable-512.png',
 './assets/mascot/halo.webp','./assets/mascot/grafik.webp',
 './assets/icons/home.svg','./assets/icons/chart.svg','./assets/icons/book-open.svg',
 './assets/icons/login.svg','./assets/03-menguras-wadah.webp',
 './assets/04-menutup-tempat-air.webp','./assets/05-daur-ulang-lingkungan.webp',
 './assets/02-kader-memantau.webp'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all(CORE.map(async path=>{try{const response=await fetch(path,{cache:'reload'});if(response.ok)await cache.put(path,response)}catch(_){}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).then(response=>{
   if(response.ok)caches.open(CACHE).then(cache=>cache.put('./index.html',response.clone()));
   return response;
  }).catch(()=>caches.match('./index.html')));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
  if(response.ok)caches.open(CACHE).then(cache=>cache.put(request,response.clone()));
  return response;
 })));
});
