/* Menu Jelajahi, wawasan publik, dan kartu bagikan bermerek */
(() => {
'use strict';
const {open,h,P,btn,checklist} = window.JW, cfg = window.JUMANTIK_PUBLIC_CONFIG;
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const tgl = s => s ? new Date(s+'T12:00:00+07:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}) : '-';
let W = read('jw-wawasan');
async function load(){
  try { const r = await fetch(cfg.wawasan,{signal:AbortSignal.timeout(12000)}); if (!r.ok) throw r.status; W = await r.json(); write('jw-wawasan',W); }
  catch (e) { console.warn('wawasan', e); }
}
let loading = load(); addEventListener('online', () => loading = load());

const bars = list => h('div','', ...list.map((x,i) => { const bar = h('i'); bar.style.width = x.jumlah/list[0].jumlah*100+'%'; bar.style.animationDelay = i*90+'ms';
  return h('div','hbar', h('span','',x.nama), h('b','',String(x.jumlah)), h('div','progress',bar)); }));
const num = (v,t) => h('div','stat', h('span','',t), h('b','',String(v)));
/* Halaman berbasis data: tampilkan status muat, gagal, dan coba lagi */
function dataPage(title, build){
  const box = h('div');
  const draw = async () => {
    box.replaceChildren(P('Memuat data…')); await loading; if (!W) await (loading = load());
    box.replaceChildren(...(W && W.pemeriksaan ? [...build(W), h('p','asof',`Data pemeriksaan terakhir: ${tgl(W.terakhir)}`)]
      : [P('Data belum tersedia.'), btn('Coba lagi', draw)]));
  };
  open(title, box); draw();
}

const faq = [
  ['Apa itu Jumantik?','Juru pemantau jentik: warga yang memeriksa tempat air untuk mencari jentik nyamuk.'],
  ['Apakah nama dan alamat saya ditampilkan?','Tidak. Portal ini hanya menampilkan jumlah rekap.'],
  ['Kalau ada jentik, apa yang dilakukan?','Kuras dan sikat wadahnya, tutup tempat air, dan singkirkan barang yang menampung air.'],
  ['Apakah ini angka resmi?','Bukan. Ini rekap pemeriksaan rumah, bukan angka bebas jentik resmi.']
];
const week = () => { const d = new Date(); d.setDate(d.getDate()-(d.getDay()+6)%7); return d.toDateString(); };
function plan(){
  const el = checklist(['Kuras bak mandi','Tutup drum dan tandon','Cek dispenser dan alas pot','Singkirkan barang bekas'], (n,t) => n===t ? 'Minggu ini beres!' : `${n} dari ${t} selesai`);
  const list = [...el.querySelectorAll('.check')], saved = read('jw-plan');
  if (saved?.week === week()) saved.on.forEach(i => list[i]?.click());
  list.forEach(b => b.addEventListener('click', () => write('jw-plan',{week:week(), on:list.flatMap((x,i) => x.getAttribute('aria-pressed')==='true' ? [i] : [])})));
  open('Jadwal 3M minggu ini', P('Centang yang sudah dikerjakan. Tersimpan di ponsel ini.'), el);
}
const menu = [
  ['gelas','Temuan lapangan', () => dataPage('Tempat jentik ditemukan', w => w.tempat.length ? [P('Jumlah pemeriksaan yang menemukan jentik di tiap tempat.'), bars(w.tempat)] : [P('Belum ada temuan jentik.')]), 'Wadah yang paling sering berisi jentik'],
  ['semangat','Aksi kader', () => dataPage('Tindakan di lapangan', w => w.aksi.length ? [P('Jumlah pemeriksaan yang mencatat tindakan ini.'), bars(w.aksi)] : [P('Belum ada tindakan tercatat.')]), 'Tindakan yang dicatat saat pemeriksaan'],
  ['grafik','Jangkauan', () => dataPage('Jangkauan pemantauan', w => [h('div','stats', num(window.JWStats.get()?.kader.aktif ?? '—','Kader aktif'), num(w.kader,'Kader pernah melapor'), num(w.rt,'RT terjangkau'), num(document.querySelector('[data-k="inspected"]').dataset.v ?? w.pemeriksaan,'Pemeriksaan')), h('p','big',`${Math.round(w.m3/w.pemeriksaan*100)}% pemeriksaan mencatat 3M dilakukan.`)]), 'Seberapa luas pemantauan berjalan'],
  ['catat','Jadwal 3M', plan, 'Daftar centang untuk rumah sendiri'],
  ['ide','Tanya jawab', () => open('Tanya jawab', ...faq.map(([q,a]) => h('details','card', h('summary','',q), P(a)))), 'Jawaban singkat soal Jumantik'],
  ['toa','Bagikan', () => window.JW.share(), 'Kartu gambar untuk grup warga']
];
window.JW.row = (m,t,d,fn) => { const b = btn('', fn, 'row-link mi'); b.append(Object.assign(h('img'),{src:`assets/mascot/${m}.webp`,alt:''}), h('span','', h('b','',t), d)); return b; };
document.querySelector('#menu').append(...menu.map(([m,t,fn,d]) => window.JW.row(m,t,d,fn)));
})();
