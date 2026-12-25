/* Kartu pop-up: satu per sesi baru, bergantian */
(()=>{'use strict';
try{if(sessionStorage.getItem('jw-pop'))return}catch{return}
/* [tema, label, maskot, judul, isi, [tombol, aksi], ucapan saat maskot diketuk] */
const K=[
['biru','Sapaan','halo','Halo, tetangga!','Sudah lihat bak mandi minggu ini? Lima menit saja bisa melindungi orang serumah.',['Periksa rumahku','#periksa'],['Senang bertemu kamu!','Ajak orang serumah ikut cek, yuk.','Pilih satu hari tetap tiap minggu.']],
['hijau','Tahukah kamu','ide','Telur nyamuk tahan kering','Telurnya bisa bertahan berbulan-bulan di dinding wadah. Makanya perlu disikat, bukan cuma dibuang airnya.',['Cara mencegah','cegah'],['Sikat sampai ke sudut!','Air terisi lagi, telur bisa menetas.','Tempat minum burung juga, ya.']],
['ungu','Mitos atau fakta','cari','“Sudah fogging, berarti aman.”','Menurutmu bagaimana?',null,['Hmm, coba pikirkan.','Ingat, jentik hidup di air.']],
['jingga','Permainan','semangat','Bisa tangkap 8 jentik?','Uji ketelitianmu. Sebentar saja, seru untuk dimainkan bareng anak.',['Main sekarang','.play'],['Ayo, kamu pasti bisa!','Mata jeli, jari cepat.','Kalahkan rekor keluargamu!']],
['merah','Penting','kaget','Demam turun belum tentu aman','Segera ke puskesmas bila ada muntah terus, sakit perut, perdarahan, lemas, atau tangan dan kaki dingin.',['Lihat tanda bahaya','cegah'],['Jangan tunggu parah.','Minum yang cukup, ya.','Hindari ibuprofen tanpa saran dokter.']],
['biru','Gerakan warga','toa','Satu rumah, satu penjaga','Bagikan ajakan cek jentik ke grup RT. Kartunya sudah bercap dan siap kirim.',['Buat kartu ajakan','share'],['Suaramu berarti!','Satu pesan bisa mengingatkan banyak rumah.']],
['hijau','Jumantik Warakas','hp','Simpan di layar utama','Kondisi RW dan panduan 3M jadi satu ketukan dari ponselmu.',['Pasang aplikasi','#install'],['Praktis, kan?','Tidak perlu toko aplikasi.']]];
function show(){
if(document.documentElement.classList.contains('splashing')||document.querySelector('dialog[open]')||document.body.classList.contains('locked'))return setTimeout(show,800);
let n=0;try{n=+localStorage.getItem('jw-pop-n')||0;localStorage.setItem('jw-pop-n',n+1);sessionStorage.setItem('jw-pop','1')}catch{}
const[tm,label,mas,judul,isi,aksi,kata]=K[n%K.length],d=document.createElement('dialog');d.className='pop '+tm;d.setAttribute('aria-labelledby','popT');
d.innerHTML=`<button class="pop-x" aria-label="Tutup">✕</button><div class="pop-top"><p class="pop-say" aria-live="polite">Ketuk aku!</p><button class="pop-mas" aria-label="Sapa maskot"><img src="assets/mascot/${mas}.webp" alt=""></button></div><div class="pop-body"><small>${label}</small><h2 id="popT">${judul}</h2><p class="pop-isi">${isi}</p>${aksi?`<button class="pop-go">${aksi[0]}</button>`:'<div class="pop-q"><button data-q="0">Fakta</button><button data-q="1">Mitos</button></div>'}</div>`;
document.body.append(d);let i=0;const q=s=>d.querySelector(s),say=t=>q('.pop-say').textContent=t,face=m=>q('.pop-mas img').src=`assets/mascot/${m}.webp`;
d.addEventListener('keydown',e=>e.stopPropagation());d.addEventListener('close',()=>d.remove());addEventListener('popstate',()=>d.close(),{once:true});
d.onclick=e=>{e.stopPropagation();const t=e.target.closest('button');
if(!t){if(e.target===d)d.close();return}
if(t.matches('.pop-x'))return d.close();
if(t.matches('.pop-mas')){say(kata[i++%kata.length]);t.classList.remove('boing');void t.offsetWidth;t.classList.add('boing');navigator.vibrate?.(15);return}
if(t.dataset.q){const ok=t.dataset.q==='1';face(ok?'semangat':'pusing');say(ok?'Betul!':'Belum tepat.');q('.pop-isi').textContent='Itu mitos. Fogging hanya menyasar nyamuk dewasa. Jentik di wadah tetap harus dibersihkan.';q('.pop-q').remove();return}
d.close();const a=aksi[1];if(a==='share')window.JW.share();else if(a==='cegah')location.hash='cegah';else document.querySelector(a)?.click()};
d.showModal()}
setTimeout(show,900)})();
