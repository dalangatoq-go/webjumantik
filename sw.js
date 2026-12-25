const CACHE = 'jumantik-public-v33';
const CORE = ['./','./index.html','./app.css','./app.js','./fx.js','./photos.js','./polish.js','./stats.js','./mitra.js','./menu.js','./assets/fonts/display.woff2','./assets/fonts/body.woff2','./assets/01-lingkungan-waraks.webp','./assets/02-kader-memantau.webp','./assets/06-siklus-hidup-nyamuk.webp','./studio.js','./v27.css','./splash.css','./assets/splash.webp','./assets/splash-640.webp','./popup.js','./popup.css','./compat.js','./menu2.js','./header.css','./assets/logo-header.webp','./assets/mascot/terimakasih.webp','./petugas.js','./petugas.css','./assets/mascot/pusing.webp','./assets/logo.webp','./kartu.js','./hero.js','./isi.js','./assets/mascot/gelas.webp','./assets/mascot/cinta.webp','./assets/mascot/hp.webp','./assets/mascot/grafik.webp','./assets/mascot/halo.webp','./public-data.js','./manifest.webmanifest',
  './assets/icons/sprite.svg','./assets/hero.webp','./assets/icon-192.png','./assets/icon-512.png',
  ...['gelas','larang','cari','ide','semangat','toa','kaget','catat'].map(m => `./assets/mascot/${m}.webp`),
  ...['03-menguras-wadah','04-menutup-tempat-air','05-daur-ulang-lingkungan'].map(f => `./assets/${f}.webp`)];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await Promise.all(CORE.map(async p => { try { const r = await fetch(p,{cache:'reload'}); if (r.ok) await c.put(p,r); } catch {} }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE && k.startsWith('jumantik-public')) await caches.delete(k);
  await self.clients.claim();
})()));
// Gambar: cache dulu. Halaman, CSS, JS: jaringan dulu. Data server (lintas origin) tidak di-cache di sini.
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const put = r => { if (r.ok) c.put(q, r.clone()); return r; };
    if (q.destination === 'image') return (await c.match(q)) || fetch(q).then(put);
    try { return put(await fetch(q)); }
    catch { return (await c.match(q)) || (q.mode === 'navigate' ? c.match('./index.html') : Response.error()); }
  })());
});
