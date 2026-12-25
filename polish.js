/* Siklus nyamuk, bandingkan RW, dan interaksi halaman detail */
(() => {
'use strict';
const {open,h,P,btn} = window.JW, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const mas = n => Object.assign(h('img'), {src:`assets/mascot/${n}.webp`, alt:''});

const card = (m,t,d,fn) => { const b = btn('', fn, 'row-link'); b.append(mas(m), h('span','', h('b','',t), d)); return b; };
const stages = [['Telur','Menempel di dinding wadah, sedikit di atas air. Karena itu dinding harus disikat.'],['Jentik','Bergerak di air. Pada tahap ini paling mudah dibasmi.'],['Pupa','Bentuk peralihan sebelum menjadi nyamuk.'],['Nyamuk','Terbang dan dapat menularkan demam berdarah.']];
function cycle(){
  const out = h('div','card'), tabs = h('div','seg', ...stages.map(([n],i) => btn(n, () => show(i), '')));
  const show = i => { [...tabs.children].forEach((b,k) => b.setAttribute('aria-pressed', k===i)); out.replaceChildren(h('h3','',stages[i][0]), P(stages[i][1])); out.classList.remove('flip'); void out.offsetWidth; out.classList.add('flip'); };
  open('Siklus hidup nyamuk', Object.assign(h('img','s-img'),{src:'assets/06-siklus-hidup-nyamuk.webp',alt:'Siklus hidup nyamuk'}), tabs, out); show(0);
}
$('#cegah .places').before(card('ide','Dari telur sampai nyamuk','Lihat tiap tahapnya.', cycle));

function compare(){
  const rw = $$('#tiles .tile').map(t => [t.dataset.rw, t.getAttribute('aria-label')]);
  let data; try { data = JSON.parse(localStorage.getItem('jw-rekap-v1')); } catch {}
  const pick = () => { const s = h('select','pick-rw', ...rw.map(([n]) => Object.assign(h('option','','RW '+n), {value:n}))); const o = h('div','card flip');
    const set = () => { const r = data?.rw.find(x => x.nomor === +s.value), bar = h('i'); bar.style.width = (r?.inspected ? r.positive/r.inspected*100 : 0) + '%';
      o.replaceChildren(h('p','big', r?.inspected ? `${r.positive} dari ${r.inspected} ada jentik` : 'Belum diperiksa'), h('div','progress red', bar)); };
    s.setAttribute('aria-label','Pilih RW'); s.onchange = set; set(); return h('div','', s, o); };
  open('Bandingkan RW', ...(rw.length ? [pick(), pick()] : [P('Data RW belum tersedia. Periksa sambungan internet.')]));
  if (rw.length > 1) { const s = $$('.sheet select')[1]; s.selectedIndex = 1; s.onchange(); }
}
$('#kondisi .split').before(card('cari','Bandingkan dua RW','Pilih lalu lihat berdampingan.', compare));

/* Halaman detail */
const dots = (part, total) => { const n = total ? Math.round(part/total*100) : 0; return h('div','dots', ...Array.from({length:100}, (_,i) => { const d = h('i', i<n ? 'on' : ''); d.style.animationDelay = i*8+'ms'; return d; })); };
function enhance(sheet){
  const body = sheet.querySelector('.s-body'), title = sheet.querySelector('h2').textContent;
  if (body.querySelector('.arena,.pitch')) return;
  if (title === 'Tanya jawab') {
    const q = Object.assign(h('input','search'), {type:'search', placeholder:'Cari pertanyaan', ariaLabel:'Cari pertanyaan'}), none = P('Tidak ada yang cocok. Coba kata lain.'); none.hidden = true;
    q.oninput = () => { let n = 0; body.querySelectorAll('details').forEach(d => { d.hidden = !d.textContent.toLowerCase().includes(q.value.toLowerCase()); n += !d.hidden; }); none.hidden = n > 0; };
    body.prepend(q, none);
  }
  const huge = body.querySelector('.huge:not(.person)');
  if (huge) { const total = +$('[data-k="inspected"]').dataset.v || 0, v = +huge.textContent.replace(/\D/g,''); if (total) huge.after(dots(v,total), P(`Setiap titik mewakili 1% dari ${total} pemeriksaan.`)); }
  if (title === 'Ringkasan pemeriksaan') {
    const total = +$('[data-k="inspected"]').dataset.v || 0, bad = +$('[data-k="positive"]').dataset.v || 0;
    if (total) { const o = h('div'); const show = (v,t) => o.replaceChildren(h('p','big',`${Math.round(v/total*100)}% ${t}`), dots(v,total));
      body.append(h('div','seg', btn('Ada jentik', () => show(bad,'ada jentik'), ''), btn('Tidak ada jentik', () => show(total-bad,'tidak ada jentik'), '')), o); show(bad,'ada jentik'); }
  }
  if (title === 'Rincian pemeriksaan') {
    const cols = $$('#chart .col'), out = body.querySelector('.big'); let i = cols.findIndex(c => c.getAttribute('aria-label') === out.textContent);
    const go = d => { i = Math.min(cols.length-1, Math.max(0, i+d)); out.textContent = cols[i].getAttribute('aria-label'); };
    body.append(h('div','seg', btn('Hari sebelumnya', () => go(-1), ''), btn('Hari berikutnya', () => go(1), '')));
  }
  if (title.startsWith('Tentang')) body.append(...[['Siapa yang bergerak?','Kader Jumantik, warga yang memeriksa jentik di lingkungannya.'],['Data apa yang tampil?','Hanya rekap jumlah, tanpa nama dan alamat.']].map(([a,b]) => h('details','card', h('summary','',a), P(b))));
}
const sheet = $('.sheet');
new MutationObserver(() => !sheet.hidden && enhance(sheet)).observe(sheet, {attributes:true, attributeFilter:['hidden']});
})();
