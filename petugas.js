/* Pengingat maskot untuk petugas: sekali per sesi, tidak menghalangi halaman */
(()=>{'use strict';
try{if(sessionStorage.getItem('jw-tugas'))return}catch{return}
let calm=0;
const t=setInterval(()=>{
 const busy=document.documentElement.classList.contains('splashing')||document.querySelector('dialog[open]')||document.body.classList.contains('locked')||document.hidden;
 if(location.hash==='#petugas')return clearInterval(t);
 calm=busy?0:calm+1;if(calm<5)return;clearInterval(t);
 try{sessionStorage.setItem('jw-tugas','1')}catch{}
 const b=document.createElement('aside');b.className='nudge';b.setAttribute('role','status');
 b.innerHTML='<img src="assets/mascot/toa.webp" alt="" width="84" height="77"><div><b>Kamu petugas?</b><p>Buka aplikasinya di bagian <strong>Akses petugas</strong>, paling bawah halaman.</p><a href="#petugas">Buka sekarang</a></div><button aria-label="Tutup">✕</button>';
 b.onclick=e=>{e.stopPropagation();if(e.target.closest('a,button'))b.remove()};
 addEventListener('hashchange',()=>b.remove(),{once:true});
 document.body.append(b)},1000)})();
