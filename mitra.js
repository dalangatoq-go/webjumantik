/* Profil program untuk instansi/mitra + galeri kegiatan */
(() => {
'use strict';
const {open,h,P,btn} = window.JW, cfg = window.JUMANTIK_PUBLIC_CONFIG;
const icon = n => { const d = h('span','ic'); d.innerHTML = `<svg aria-hidden="true"><use href="assets/icons/sprite.svg#jw-${n}"/></svg>`; return d; };
const pic = (m) => Object.assign(h('img','s-img mas'), {src:`assets/mascot/${m}.webp`, alt:''});
const row = (i,t,d) => h('div','card row', icon(i), h('div','', h('b','',t), P(d)));
const photos = () => [...document.querySelectorAll('#galeri figure')].map(f => {
  const c = f.cloneNode(true); c.tabIndex = 0;
  c.onclick = () => c.classList.toggle('wide');
  c.onkeydown = e => e.key === 'Enter' && c.click(); return c;
});
const gallery = () => { const p = photos(); return p.length ? h('div','gallery', ...p) : h('div','card', pic('cari'), P('Foto kegiatan sedang diseleksi pengelola.')); };

async function partner(){
  const stats = h('div','', P('Memuat data…'));
  await Promise.race([window.JWStats.load(), new Promise(r => setTimeout(r,3000))]);
  if (!document.querySelector('.sheet').hidden) return;
  const msg = h('p','big');
  const contact = cfg.kontak && /^(https:|mailto:|tel:)/.test(cfg.kontak)
    ? Object.assign(h('a','btn sun','Hubungi pengelola'), {href:cfg.kontak, target:'_blank', rel:'noopener'}) : '';
  open('Untuk instansi & mitra',
    h('div','pitch', pic('halo'), h('h2','',`Warga ${cfg.wilayah} sudah bergerak. Mari perkuat bersama.`)),
    stats,
    h('h2','title','Cara angka dihitung'), P(document.querySelector('.method dd').textContent),
    h('h2','title','Cara kerja'),
    row('home','Periksa','Kader memeriksa tempat air di rumah warga.'),
    row('clipboard-check','Catat','Hasil dicatat lewat aplikasi di ponsel.'),
    row('chart','Buka datanya','Rekap tampil terbuka tanpa identitas warga.'),
    h('h2','title','Bukti kegiatan'), gallery(),
    h('h2','title','Dukungan yang bisa berarti'),
    row('users','Perlengkapan kader','Senter, rompi, dan alat bantu pemantauan.'),
    row('book-open','Edukasi warga','Poster, lembar 3M Plus, dan penyuluhan.'),
    row('settings','Keberlanjutan digital','Server, penyimpanan foto, dan kuota kader.'),
    h('div','actions no-print', contact,
      btn('Simpan ringkasan (PDF)', () => print(), 'btn line'),
      btn('Kirim tautan', async () => {
        const caption = `🦟 Kenalan lebih dekat dengan Tim Jumantik Warakas!\n\nAda aksi menarik di balik gerakan kecil kami untuk Warakas yang lebih sehat. 👀\n\nYuk, intip di sini! 👇\n${cfg.situs}`;
        window.open('https://wa.me/?text='+encodeURIComponent(caption),'_blank','noopener');
      }, 'btn line')), msg);
  try {
    const r = await fetch(cfg.wawasan,{signal:AbortSignal.timeout(12000)}); if (!r.ok) throw r.status;
    const w = await r.json();
    stats.replaceChildren(h('div','stats', ...[[window.JWStats.get()?.koordinator.aktif ?? '—','Koordinator aktif'],[window.JWStats.get()?.kader.aktif ?? '—','Kader aktif'],[w.rt,'RT terjangkau'],[Number(document.querySelector('[data-k="inspected"]').dataset.v ?? w.pemeriksaan),'Pemeriksaan']].map(([v,t]) => h('div','stat', h('span','',t), h('b','',String(v))))),
      h('p','asof', `Data pemeriksaan terakhir: ${w.terakhir ? new Date(w.terakhir+'T12:00:00+07:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}) : '-'}`));
  } catch (e) { console.warn(e); stats.replaceChildren(P('Data belum tersedia. Periksa sambungan internet.')); }
}
const tile = (m,t,d,fn) => window.JW.row(m,t,d,fn);
document.querySelector('#menu').append(
  tile('hp','Galeri kegiatan','Foto dari kegiatan kader', () => open('Galeri kegiatan', P('Ketuk foto untuk memperbesar.'), gallery())),
  tile('cinta','Untuk mitra','Profil program dan cara mendukung', partner));
const banner = btn('', partner, 'invite');
banner.append(Object.assign(h('img'),{src:'assets/mascot/semangat.webp',alt:''}), h('span','', h('b','','Instansi & mitra, mari berkolaborasi'), 'Lihat kerja kader dan data aktualnya'));
document.querySelector('#menu').after(banner);
})();
