(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const cfg = window.JUMANTIK_PUBLIC_CONFIG || {};
const KEY = 'jw-rekap-v1';
const n = v => new Intl.NumberFormat('id-ID').format(v);
const day = (s, o={day:'numeric',month:'long',year:'numeric'}) => new Date(s+'T12:00:00+07:00').toLocaleDateString('id-ID',{timeZone:'Asia/Jakarta',...o});
const el = (tag, props={}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const pct = (a,b) => b ? a/b*100 : 0;
let data = null, selected = null, busy = false, toastTimer;

$$('[data-wilayah]').forEach(e => cfg.wilayah && (e.textContent = cfg.wilayah));
$$('[data-lokasi]').forEach(e => cfg.lokasi && (e.textContent = cfg.lokasi));
function toast(t){ const e=$('#toast'); e.textContent=t; e.hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>e.hidden=true,3500); }

/* Tab */
const tabs = ['beranda','kondisi','cegah','petugas'];
const alias = {pemantauan:'kondisi', edukasi:'cegah', akses:'petugas'};
let current;
function movePill(){
  const a=$('.nav a[aria-current]'), p=$('.pill');
  p.style.opacity = a ? 1 : 0; if (!a) return;
  p.style.width=a.offsetWidth+'px'; p.style.height=a.offsetHeight+'px';
  p.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;
}
addEventListener('resize', movePill); document.fonts?.ready.then(movePill);
function route(focus){
  let h = location.hash.slice(1); if (h==='isi') return;
  h = alias[h] || h; const tab = tabs.includes(h) ? h : 'beranda';
  const back = tabs.indexOf(tab) < tabs.indexOf(current), changed = current && current !== tab;
  current = tab;
  $$('.page').forEach(p => { p.hidden = p.id !== tab; p.classList.remove('enter','back'); });
  if (changed) $('#'+tab).classList.add('enter', ...(back ? ['back'] : []));
  $$('[data-tab]').forEach(a => a.dataset.tab===tab ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  movePill();
  scrollTo({top:0,behavior:'instant'}); if (focus) $('#isi').focus({preventScroll:true});
}
addEventListener('hashchange', () => route(true));

/* Data */
const pair = r => r && Number.isFinite(r.inspected) && Number.isFinite(r.positive) && r.positive >= 0 && r.positive <= r.inspected;
const valid = d => !!d && pair(d.summary) && Array.isArray(d.rw) && d.rw.every(r => pair(r) && Number.isInteger(r.nomor))
  && Array.isArray(d.daily) && d.daily.every(r => pair(r) && /^\d{4}-\d\d-\d\d$/.test(r.date));
function setNum(e, v){ e.dataset.v = v; e.textContent = n(v); }
function period(){
  const {firstDate:a,lastDate:b} = data.summary;
  if (!a || !b) return 'Belum ada pemeriksaan';
  return a===b ? `Kondisi per ${day(b)}` : `Pemeriksaan ${day(a,{day:'numeric',month:'short'})} – ${day(b)}`;
}
function render(){
  const s = data.summary;
  const v = {inspected:s.inspected, positive:s.positive, negative:s.inspected-s.positive};
  $$('[data-k]').forEach(e => setNum(e, v[e.dataset.k]));
  $('[data-headline]').textContent = !s.inspected ? 'Belum ada pemeriksaan'
    : s.positive ? `Jentik ditemukan di ${n(s.positive)} dari ${n(s.inspected)} pemeriksaan`
    : `Tidak ditemukan jentik pada ${n(s.inspected)} pemeriksaan`;
  renderTiles(); renderDetail(); renderChart();
}
const state = r => !r.inspected ? 'none' : r.positive ? 'bad' : 'ok';
const label = {none:'Belum diperiksa', bad:'Ada jentik', ok:'Tidak ditemukan jentik'};
function renderTiles(){
  const focused = document.activeElement?.dataset?.rw;
  $('#tiles').replaceChildren(...[...data.rw].sort((a,b)=>a.nomor-b.nomor).map(r => {
    const b = el('button',{type:'button',className:'tile '+state(r)}, el('small',{textContent:'RW'}), el('b',{textContent:String(r.nomor).padStart(2,'0')}));
    b.dataset.rw = r.nomor;
    b.setAttribute('aria-pressed', selected===r.nomor);
    b.setAttribute('aria-label', `RW ${r.nomor}: ${label[state(r)]}`);
    b.onclick = () => { selected = r.nomor; $$('#tiles .tile').forEach(t => t.setAttribute('aria-pressed', t===b)); renderDetail();
    };
    return b;
  }));
  if (focused) $(`[data-rw="${focused}"]`)?.focus({preventScroll:true});
}
function renderDetail(){
  const r = data.rw.find(x => x.nomor===selected) || data.summary;
  const one = r !== data.summary, k = state(r);
  $('#dTitle').textContent = one ? `RW ${String(r.nomor).padStart(2,'0')}` : 'Seluruh RW';
  const badge = $('#dBadge'); badge.textContent = label[k]; badge.className = 'badge '+(k==='none'?'':k);
  $('#dText').textContent = !r.inspected ? 'Belum ada informasi pemeriksaan untuk wilayah ini.'
    : `${n(r.positive)} dari ${n(r.inspected)} pemeriksaan menemukan jentik.`;
  $('#dBar .ok').style.width = pct(r.inspected-r.positive,r.inspected)+'%';
  $('#dBar .bad').style.width = pct(r.positive,r.inspected)+'%';
  $('#all').hidden = !one;
}
$('#all').onclick = () => { selected = null; renderTiles(); renderDetail(); };
function renderChart(){
  const rows = [...data.daily].sort((a,b)=>a.date.localeCompare(b.date)).slice(-7);
  const max = Math.max(1,...rows.map(r=>r.inspected));
  const cols = rows.map(r => {
    const red = el('i'); red.style.height = pct(r.positive,r.inspected)+'%';
    const stack = el('span',{className:'stack'},red); stack.style.height = (r.inspected/max*100)+'%';
    const b = el('button',{type:'button',className:'col'}, el('span',{textContent:n(r.inspected)}), el('span',{className:'track'},stack),
      el('small',{textContent:day(r.date,{day:'numeric',month:'short'})}));
    const info = `${day(r.date)}: ${n(r.inspected)} pemeriksaan, ${n(r.positive)} ada jentik`;
    b.setAttribute('aria-label',info); b.setAttribute('aria-pressed','false');
    b.onclick = () => { cols.forEach(c=>c.setAttribute('aria-pressed',c===b)); $('#pick').textContent = info; };
    return b;
  });
  $('#chart').replaceChildren(...cols);
  cols.length ? cols.at(-1).onclick() : ($('#pick').textContent='Belum ada pemeriksaan');
}
function asof(text){ $$('[data-asof]').forEach(e => e.textContent = text); }
let lastJson = '';
function show(d, fresh){
  data = d;
  const json = JSON.stringify([d.summary,d.rw,d.daily]);
  if (json !== lastJson) { lastJson = json; render(); }
  asof(period() + (fresh ? '' : ' · informasi tersimpan'));
}
async function load(){
  if (busy) return; busy = true;
  try {
    const res = await fetch(cfg.endpoint,{signal:AbortSignal.timeout(12000),cache:'no-store'});
    if (!res.ok) throw new Error('HTTP '+res.status);
    const d = await res.json(); if (!valid(d)) throw new Error('Format data');
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
    show(d,true);
  } catch (e) {
    console.warn(e);
    let c = data; if (!c) try { c = JSON.parse(localStorage.getItem(KEY)); } catch {}
    if (valid(c)) show(c,false);
    else { asof('Informasi belum tersedia'); $('[data-headline]').textContent='Periksa sambungan internet Anda'; }
  } finally { busy = false; }
}

/* Tempat jentik */
const places = [
  ['Bak mandi','Telur nyamuk menempel di dinding bak. Sikat dindingnya, tidak cukup hanya mengganti air.','gelas'],
  ['Drum air','Tutup rapat drum dan tandon agar nyamuk tidak bisa masuk untuk bertelur.','larang'],
  ['Dispenser','Tampungan tetesan air di bawah keran sering terlupa. Buang dan bersihkan.','cari'],
  ['Pot & vas','Alas pot dan vas bunga menyimpan air diam-diam. Ganti atau keringkan.','ide'],
  ['Barang bekas','Ban, kaleng, dan botol menampung air hujan. Daur ulang atau simpan tertutup.','semangat'],
  ['Talang air','Daun yang menyumbat talang membuat air menggenang. Bersihkan terutama saat musim hujan.','toa']
];
function pick(i){
  const [t,text,img] = places[i];
  $('#pTitle').textContent=t; $('#pText').textContent=text; $('#pImg').src=`assets/mascot/${img}.webp`;
  $$('#chips button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
$('#chips').append(...places.map(([t],i) => el('button',{type:'button',textContent:t,onclick:()=>pick(i)})));
pick(0);

/* Foto kegiatan: hanya yang disetujui pengelola; bagian disembunyikan bila kosong */
async function loadGaleri(){
  if (!cfg.galeri) return void ($('#galeriBox').hidden = true);
  try {
    const res = await fetch(cfg.galeri,{signal:AbortSignal.timeout(12000)});
    if (!res.ok) throw new Error('HTTP '+res.status);
    const {foto} = await res.json();
    $('#galeri').replaceChildren(...foto.map(k => {
      const img = el('img',{src:k.url, alt:k.judul, loading:'lazy'});
      const fig = el('figure',{}, img, el('figcaption',{textContent:`${k.judul} · ${day(k.tanggal)}`}));
      img.onerror = () => { fig.remove(); if (!$('#galeri').children.length) $('#galeriBox').hidden = true; };
      return fig;
    }));
    $('#galeriBox').hidden = !foto.length;
  } catch (e) { console.warn(e); if (!$('#galeri').children.length) $('#galeriBox').hidden = true; }
}
loadGaleri();
setInterval(() => { if (!document.hidden && !document.body.classList.contains('locked')) loadGaleri(); }, 300000);
addEventListener('online', loadGaleri);

/* Bagikan & pasang */
$('#share').onclick = async () => {
  if (!data) return toast('Informasi belum tersedia');
  const s = data.summary;
  const text = `Info jentik ${cfg.wilayah}. ${period()}: jentik ditemukan di ${s.positive} dari ${s.inspected} pemeriksaan. Yuk lakukan 3M Plus.`;
  try {
    if (navigator.share) await navigator.share({title:`Jumantik ${cfg.wilayah}`,text,url:cfg.situs});
    else { await navigator.clipboard.writeText(`${text} ${cfg.situs}`); toast('Info disalin'); }
  } catch (e) { if (e.name!=='AbortError') toast('Belum bisa dibagikan'); }
};
let promptEvent;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEvent=e; });
addEventListener('appinstalled', () => $('#install').hidden = true);
if (matchMedia('(display-mode: standalone)').matches) $('#install').hidden = true;
$('#install').onclick = async () => {
  if (!promptEvent) return toast('Buka menu browser, pilih "Tambahkan ke layar utama"');
  promptEvent.prompt(); await promptEvent.userChoice; promptEvent=null;
};
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn);

route(false); load();
setInterval(() => { if (!document.hidden) load(); }, Math.max(30000, Number(cfg.refreshMs)||60000));
addEventListener('online', load);
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
})();
