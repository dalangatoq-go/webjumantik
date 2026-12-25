/* Jumlah koordinator & kader dari database (fungsi public-statistik: angka saja, tanpa identitas).
   Publik tidak boleh membaca tabel (RLS), jadi pembaruan memakai pengambilan ulang berkala, bukan Realtime. */
(() => {
'use strict';
const cfg = window.JUMANTIK_PUBLIC_CONFIG, KEY = 'jw-statistik-v1', EVERY = 30000;
const box = document.querySelector('#roll'), field = box.querySelector('.field'), status = box.querySelector('.roll-status'), retry = box.querySelector('.retry');
const n = v => new Intl.NumberFormat('id-ID').format(v);
const jam = s => new Date(s).toLocaleString('id-ID', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit', timeZone:'Asia/Jakarta'});
const count = v => Number.isInteger(v) && v >= 0;
const valid = d => !!d && ['koordinator','kader'].every(k => d[k] && count(d[k].aktif) && count(d[k].cuti)) && !Number.isNaN(Date.parse(d.updatedAt));
let data = null, busy = null, drawn = '';

function draw(state){
  box.dataset.state = state;
  box.setAttribute('aria-busy', state === 'loading');
  retry.hidden = state !== 'error' && state !== 'stale';
  for (const k of ['koordinator','kader']) {
    const col = box.querySelector(`[data-role="${k}"]`);
    col.querySelector('.num').textContent = data ? n(data[k].aktif) : state === 'error' ? '—' : '';
    col.querySelector('.note').textContent = !data ? '' : data[k].cuti ? `${n(data[k].cuti)} sedang cuti` : data[k].aktif ? '' : 'Belum ada yang aktif';
  }
  status.textContent = state === 'loading' ? 'Mengambil jumlah dari database…'
    : state === 'error' ? 'Jumlah belum bisa dimuat. Periksa sambungan internet.'
    : state === 'stale' ? `Gagal memperbarui. Ini data tersimpan per ${jam(data.updatedAt)}.`
    : `Diperiksa ke database ${jam(data.updatedAt)} WIB.`;
  /* Satu titik = satu orang */
  const a = data?.koordinator.aktif || 0, b = data?.kader.aktif || 0, sig = a + '/' + b;
  if (sig !== drawn) {
    drawn = sig;
    const dot = c => Object.assign(document.createElement('i'), {className:c});
    field.replaceChildren(...(a + b <= 800 ? [...Array.from({length:a}, () => dot('k')), ...Array.from({length:b}, () => dot(''))] : []));
    field.hidden = !field.childElementCount;
    field.setAttribute('aria-label', `${a} koordinator dan ${b} kader, satu titik untuk satu orang`);
    box.querySelector('.key').hidden = field.hidden;
  }
  dispatchEvent(new CustomEvent('jw-statistik'));
}

function load(){
  return busy ||= (async () => {
    try {
      const r = await fetch(cfg.statistik, {signal:AbortSignal.timeout(12000), cache:'no-store'});
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json(); if (!valid(d)) throw new Error('Format data');
      data = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
      draw('ok');
    } catch (e) {
      console.warn('statistik', e);
      if (!data) try { const c = JSON.parse(localStorage.getItem(KEY)); if (valid(c)) data = c; } catch {}
      draw(data ? 'stale' : 'error');
    } finally { busy = null; }
  })();
}
retry.onclick = () => { if (!data) draw('loading'); load(); };
window.JWStats = {get: () => data, state: () => box.dataset.state, load};
draw('loading'); load();
setInterval(() => { if (!document.hidden) load(); }, EVERY);
addEventListener('online', load);
addEventListener('offline', () => data && draw('stale'));
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
})();
