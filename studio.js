/* Permainan "Buru jentik" (jentik berenang di arena) */
(() => {
'use strict';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mk = (t,c) => Object.assign(document.createElement(t), {className:c||''});

/* Kolam: ripple + jentik. catchable = bisa ditangkap (permainan) */
function pond(host, {count=9, catchable=false, onCatch}={}){
  const c = mk('canvas','pond'), g = c.getContext('2d'); host.prepend(c);
  let W=0, H=0, raf=0, seen=true; const rings=[], rnd=(a,b)=>a+Math.random()*(b-a);
  const bugs = Array.from({length:count}, () => ({x:Math.random(), y:Math.random(), a:rnd(0,6.28), p:rnd(0,6), v:rnd(18,34)}));
  const size = () => { const d = Math.min(2, devicePixelRatio||1); W=host.clientWidth; H=host.clientHeight; c.width=W*d; c.height=H*d; g.setTransform(d,0,0,d,0,0); };
  const ring = (x,y) => { if (rings.length<14) rings.push({x,y,r:4}); };
  let last=0, drop=0;
  function frame(t){
    const dt = Math.min(.05,(t-last)/1000); last=t; g.clearRect(0,0,W,H);
    if ((drop+=dt) > 1.3) { drop=0; ring(rnd(0,W), rnd(0,H)); }
    for (let i=rings.length-1;i>=0;i--){ const r=rings[i]; r.r+=dt*55; const a=1-r.r/90;
      if (a<=0) { rings.splice(i,1); continue; }
      g.strokeStyle=`rgba(190,255,230,${a*.55})`; g.lineWidth=2; g.beginPath(); g.ellipse(r.x,r.y,r.r,r.r*.5,0,0,7); g.stroke(); }
    for (const b of bugs){ if (b.gone) continue;
      b.a += Math.sin(t/600+b.p)*dt*2; b.x += Math.cos(b.a)*b.v*dt/W; b.y += Math.sin(b.a)*b.v*dt/H;
      if (b.x<.04||b.x>.96) { b.a=3.14-b.a; b.x=Math.min(.96,Math.max(.04,b.x)); }
      if (b.y<.06||b.y>.94) { b.a=-b.a; b.y=Math.min(.94,Math.max(.06,b.y)); }
      g.fillStyle = catchable ? '#ffd777' : 'rgba(255,215,119,.55)';
      for (let s=0;s<9;s++){ const w=Math.sin(t/110+b.p-s*.7)*s*.5;
        g.beginPath(); g.arc(b.x*W-Math.cos(b.a)*s*3.2-Math.sin(b.a)*w, b.y*H-Math.sin(b.a)*s*3.2+Math.cos(b.a)*w, s?4.2-s*.35:5.5, 0, 7); g.fill(); } }
    if (seen && !calm && c.isConnected && host.offsetParent!==null) raf=requestAnimationFrame(frame); else raf=0;
    if (!c.isConnected) { io.disconnect(); ac.abort(); }
  }
  const run = () => { if (!raf && c.isConnected && host.offsetParent!==null) { size(); last=performance.now(); raf=requestAnimationFrame(frame); } };
  host.addEventListener('pointerdown', e => {
    const q=c.getBoundingClientRect(), x=e.clientX-q.left, y=e.clientY-q.top; ring(x,y);
    if (catchable) { const b=bugs.find(b=>!b.gone && Math.hypot(b.x*W-x,b.y*H-y)<34); if (b) { b.gone=true; ring(x,y); ring(x+8,y); navigator.vibrate?.(30); onCatch(bugs.filter(b=>b.gone).length); } }
    if (calm) { size(); frame(performance.now()); }
  });
  const io = new IntersectionObserver(es => { seen=es[0].isIntersecting; if (seen) run(); }), ac = new AbortController(); io.observe(host);
  addEventListener('resize', size, {signal:ac.signal}); addEventListener('hashchange', () => setTimeout(run,60), {signal:ac.signal});
  setTimeout(() => { run(); if (calm) { size(); frame(0); } }, 60);
}

window.JW.pond = pond;

function game(){
  const score = mk('p','big'), area = mk('div','arena'); score.textContent = 'Ketuk jentik yang berenang. Tertangkap 0 dari 8.';
  window.JW.open('Buru jentik', score, area);
  pond(area, {count:8, catchable:true, onCatch:n => { score.textContent = n<8 ? `Tertangkap ${n} dari 8.` : 'Bersih! Di rumah, kuras dan sikat wadahnya.'; score.classList.toggle('win', n===8); }});
}
const play = mk('button','row-link play'); play.type='button'; play.onclick=game;
play.innerHTML = '<img src="assets/mascot/cari.webp" alt=""><span><b>Bisa temukan semua jentik?</b>Main sebentar, lalu cek rumahmu.</span>';
document.querySelector('#menu').after(play);

})();
