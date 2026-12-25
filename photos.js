/* Sorotan foto kegiatan: acak dari server, ganti tiap 6 detik, tanpa memotong foto */
(() => {
'use strict';
const src = document.querySelector('#galeri'), {h,btn,open} = window.JW;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, DUR = 6000;
const back = h('img','back'), front = h('img','front'), cap = h('span','cap'); back.alt = '';
const stage = btn('', () => open('Foto kegiatan', Object.assign(h('img','s-img'),{src:front.src, alt:front.alt}), h('p','big', cap.textContent)), 'stage');
stage.append(back, front, cap);
stage.classList.add('skeleton');
const strip = h('div','strip');
const pause = btn(calm ? 'Putar' : 'Jeda', () => { paused = !paused; pause.textContent = paused ? 'Putar' : 'Jeda'; }, 'btn line');
const show = h('div','showcase', stage, strip, pause);
src.hidden = true; src.before(show);
let list = [], i = 0, t = 0, paused = calm, seen = true;
function go(n){
  if (!list.length) return;
  i = (n + list.length) % list.length; t = 0;
  const next = new Image(); next.src = list[i].src;
  const apply = () => { stage.classList.remove('skeleton'); front.src = back.src = next.src; front.alt = list[i].alt; cap.textContent = list[i].cap; front.classList.remove('flip'); void front.offsetWidth; front.classList.add('flip');
    [...strip.children].forEach((b,k) => b.setAttribute('aria-current', k===i)); };
  next.decode().then(apply, apply);
}
function sync(){
  list = [...src.querySelectorAll('figure')].map(f => ({src:f.querySelector('img').src, alt:f.querySelector('img').alt, cap:f.querySelector('figcaption').textContent}));
  strip.replaceChildren(...list.map((p,k) => { const b = btn('', () => go(k), ''); b.setAttribute('aria-label',`Foto ${k+1}`); b.append(Object.assign(h('img'),{src:p.src, alt:''})); return b; }));
  pause.hidden = list.length < 2; go(0);
}
new MutationObserver(sync).observe(src, {childList:true});
new IntersectionObserver(e => seen = e[0].isIntersecting).observe(show);
setInterval(() => {
  if (paused || !seen || document.hidden || list.length < 2 || document.body.classList.contains('locked') || document.documentElement.classList.contains('splashing')) return;
  t += 100; if (t >= DUR) go(i+1);
}, 100);
sync();
})();
