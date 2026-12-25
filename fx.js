/* Halaman detail per komponen + animasi. Tidak ada komponen yang memindahkan tab. */
(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const h = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const P = t => h('p','',t);
const img = (src, alt='') => Object.assign(h('img','s-img'), {src, alt});
const btn = (t, fn, cls='btn sun') => Object.assign(h('button',cls,t), {type:'button', onclick:fn});

const sheet = h('div','sheet'); sheet.hidden = true; sheet.setAttribute('role','dialog'); sheet.setAttribute('aria-modal','true');
const title = h('h2');
const back = btn('← Kembali', () => history.back(), 'back-btn');
const body = h('div','s-body wrap');
sheet.append(h('div','s-head', back, title), body);
document.body.append(sheet);
let opener;
function open(t, ...nodes){
  if (!sheet.hidden) return;
  opener = document.activeElement;
  title.textContent = t; body.replaceChildren(...nodes);
  [...body.children].forEach((c,i) => c.style.setProperty('--i', i));
  sheet.hidden = false; sheet.scrollTop = 0; document.body.classList.add('locked');
  history.pushState({sheet:1}, ''); back.focus();
}
function close(){ if (sheet.hidden) return; sheet.hidden = true; document.body.classList.remove('locked'); opener?.focus?.({preventScroll:true}); }
addEventListener('popstate', close);
addEventListener('keydown', e => e.key === 'Escape' && !sheet.hidden && history.back());
if (history.state?.sheet) history.replaceState(null,'');

/* Daftar centang dengan progres */
function checklist(items, done){
  const bar = h('i'), status = h('p','big'); status.setAttribute('aria-live','polite');
  const list = items.map(t => btn(t, e => { const b = e.currentTarget; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); update(); }, 'check'));
  function update(){
    const n = list.filter(b => b.getAttribute('aria-pressed') === 'true').length;
    bar.style.width = n/list.length*100 + '%'; status.textContent = done(n, list.length);
    status.classList.toggle('win', n === list.length);
  }
  list.forEach(b => b.setAttribute('aria-pressed','false')); update();
  return h('div','', h('div','progress',bar), ...list, status);
}
const steps = (n,t) => n === t ? 'Hebat! Semua sudah dilakukan.' : `${n} dari ${t} selesai`;
const m3 = {
  Menguras: ['assets/03-menguras-wadah.webp','Bak dan ember disikat tiap minggu.',['Buang air dari wadah','Sikat dinding dan dasar','Bilas lalu isi kembali']],
  Menutup: ['assets/04-menutup-tempat-air.webp','Tempat air tertutup rapat.',['Cek tutup drum dan tandon','Tutup celah yang terbuka','Pastikan tutup dipasang lagi setelah dipakai']],
  'Mendaur ulang': ['assets/05-daur-ulang-lingkungan.webp','Barang bekas tidak menampung air.',['Kumpulkan kaleng, botol, dan ban','Buang air yang tertampung','Daur ulang atau simpan tertutup']]
};
const m3Page = k => { const [src,text,list] = m3[k]; open(k, img(src), P(text), checklist(list, steps)); };
const spots = () => $$('#chips button').map(b => b.textContent);
const homeCheck = () => open('Periksa rumahku', P('Ketuk tempat yang sudah Anda periksa hari ini.'), checklist(spots(), steps));
const snap = sel => { const c = $(sel).cloneNode(true); [c, ...c.querySelectorAll('[id]')].forEach(e => e.removeAttribute('id')); c.querySelectorAll('button').forEach(b => b.remove()); return c; };
const rwPage = () => open('Cek kondisi RW', P('Ketuk nomor RW Anda.'), (() => {
  const out = h('div','card');
  const grid = h('div','tiles', ...$$('#tiles .tile').map(t => {
    const c = t.cloneNode(true); c.setAttribute('aria-pressed','false');
    c.onclick = () => { grid.querySelectorAll('.tile').forEach(x => x.setAttribute('aria-pressed', x === c)); out.replaceChildren(P(c.getAttribute('aria-label'))); };
    return c;
  }));
  out.append(P(grid.children.length ? 'Belum ada RW dipilih.' : 'Data belum tersedia. Periksa internet Anda.'));
  return h('div','', grid, out);
})());

const install = $('#install').onclick;
window.JW = {open, h, P, btn, checklist};
const routes = [
  ['.actions a[href="#kondisi"]', rwPage],
  ['.actions a[href="#cegah"]', () => open('Cara mencegah', P('Pilih yang sudah Anda lakukan minggu ini.'), checklist(Object.keys(m3), steps))],
  ['.count', c => open(c.querySelector('span').textContent, h('p','huge person', c.querySelector('.num').textContent || '—'), P(document.querySelector('.method dd').textContent), P(document.querySelector('.roll-status').textContent))],
  ['.trio a', a => m3Page(a.querySelector('b').textContent)],
  ['#share', () => window.JW.share()],
  ['.summary', () => open('Ringkasan pemeriksaan', snap('.summary'))],
  ['.brand', () => open('Tentang Jumantik Warakas', img('assets/hero.webp'), P('Portal informasi terbuka tentang kondisi jentik nyamuk di Kelurahan Warakas.'))],
  ['#tiles .tile', t => { const l = t.getAttribute('aria-label'); open('RW ' + t.dataset.rw, snap('#detail'), P(l)); }],
  ['#chart .col', c => open('Rincian pemeriksaan', img('assets/mascot/grafik.webp'), h('p','big', c.getAttribute('aria-label')))],
  ['.stat', s => open(s.querySelector('span').textContent, h('p','huge', s.querySelector('b').textContent), P('Dari rekap pemeriksaan rumah. Identitas warga tidak ditampilkan.'))],
  ['#chips button', b => open(b.textContent, img($('#pImg').src), P($('#pText').textContent), checklist(['Sudah saya periksa','Sudah saya bersihkan atau tutup'], steps))],
  ['.urgent', () => open('Cek tanda bahaya', P('Ketuk gejala yang sedang dialami.'), checklist($$('.urgent li').map(l => l.textContent), n => n ? 'Segera ke puskesmas atau rumah sakit.' : 'Demam 38°C atau lebih tetap perlu diperiksakan. Bila ragu, hubungi petugas kesehatan.'), P('Daftar ini bukan diagnosis. Sumber: Kementerian Kesehatan RI.'))],
  ['.gallery figure', f => open('Kegiatan kader', img(f.querySelector('img').src, f.querySelector('img').alt), P(f.querySelector('figcaption').textContent))],
  ['#install', () => open('Pasang aplikasi', P('Pasang agar bisa dibuka dari layar utama.'), btn('Pasang sekarang', install), P('Bila tidak muncul, buka menu browser lalu pilih "Tambahkan ke layar utama".'))],
  ['#periksa', homeCheck]
];
$('#share').onclick = null; $('#install').onclick = null;
document.addEventListener('click', e => {
  if (sheet.contains(e.target)) return;
  for (const [sel, fn] of routes) {
    const m = e.target.closest(sel);
    if (m) { e.preventDefault(); return fn(m); }
  }
});
/* Kartu non-tombol dapat diketuk juga lewat keyboard */
$$('.summary,.stat,.urgent,.count').forEach(e => { e.classList.add('tap'); e.tabIndex = 0;
  e.addEventListener('keydown', k => { if (k.target === e && k.key === 'Enter') e.click(); }); });

})();
