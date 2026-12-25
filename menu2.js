/* Menu hamburger dan halaman layanan */
(()=>{'use strict';
const {open,h,P,btn,kartu}=window.JW,cfg=window.JUMANTIK_PUBLIC_CONFIG;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const img=m=>Object.assign(h('img'),{src:`assets/mascot/${m}.webp`,alt:''});
const say=(m,t)=>h('div','say lengkap',img(m),P(t));
const card=(t,...n)=>h('div','card',h('h3','',t),...n);
const list=a=>h('ul','',...a.map(x=>h('li','',x)));
const link=(t,href,cls='btn line wide')=>Object.assign(h('a',cls,t),{href,target:href.startsWith('http')?'_blank':'_self',rel:'noopener'});
const field=(label,el)=>h('label','fld',label,el);
const sel=a=>h('select','pick-rw',...a.map(x=>h('option','',x)));

function demam(){
 const d=Object.assign(h('input','pick-rw'),{type:'date'}),out=h('div','card');out.setAttribute('aria-live','polite');
 const show=()=>{const n=d.value?Math.floor((Date.now()-new Date(d.value+'T00:00:00'))/864e5)+1:0;
  out.replaceChildren(...(n<1?[P(d.value?'Tanggal belum boleh di masa depan.':'Pilih tanggal mulai demam.')]:[h('p','big',`Hari ke-${n}`),P(n<3?'Fase demam. Segera periksa ke puskesmas, jangan menunggu. Beri minum sedikit tapi sering.':n<=7?'Hari-hari rawan. Demam bisa turun padahal bahaya belum lewat. Periksa ke puskesmas dan pantau ketat.':'Sudah lebih dari seminggu. Periksakan kembali ke tenaga kesehatan.')]));
  if(d.value)write('jw-demam',d.value)};
 d.value=read('jw-demam')||'';d.onchange=show;show();
 open('Pendamping demam',say('kaget','Ada yang demam di rumah? Tenang, kita pantau bersama.'),field('Kapan demam mulai?',d),out,
  card('Yang dilakukan',list(['Periksa ke puskesmas untuk memastikan penyebabnya','Minum cukup: air, oralit, kuah, atau jus','Parasetamol sesuai aturan pakai','Catat suhu, minum, dan buang air kecil'])),
  card('Yang dihindari',list(['Ibuprofen atau aspirin tanpa saran dokter','Menunggu sampai lemas','Menganggap sembuh hanya karena demam turun'])),
  card('Langsung ke rumah sakit bila',list(['Muntah terus atau sakit perut hebat','Mimisan, gusi berdarah, atau BAB hitam','Sangat lemas, gelisah, tangan dan kaki dingin','Jarang sekali buang air kecil'])),
  link('Telepon darurat 112','tel:112','btn sun wide'),P('Ini panduan umum, bukan diagnosis.'))}

function lapor(){
 const rw=sel([...document.querySelectorAll('#tiles .tile')].map(t=>'RW '+t.dataset.rw).concat('RW lain / tidak tahu')),
 tp=sel(['Bak mandi','Drum atau tandon','Barang bekas','Talang atau saluran','Tempat lain']),
 ct=Object.assign(h('textarea','pick-rw'),{rows:3,maxLength:200,placeholder:'Contoh: ada ember berisi air di dekat pos ronda'}),msg=h('p','big');
 const teks=()=>`Halo Kak Kader, saya mau melaporkan tempat yang mungkin ada jentik.\nWilayah: ${rw.value}\nTempat: ${tp.value}\nCatatan: ${ct.value.trim()||'-'}\n\n🦟 Salam dari Tim Jumantik Warakas!\nBersama menjaga lingkungan agar lebih sehat.\nhttps://www.jumantik-warakas.my.id/`;
 open('Lapor jentik ke kader',say('cari','Lihat genangan mencurigakan? Susun pesannya, lalu kirim ke kader atau pengurus RT.'),field('Wilayah',rw),field('Jenis tempat',tp),field('Catatan',ct),
  btn('Kirim lewat WhatsApp',()=>window.open('https://wa.me/?text='+encodeURIComponent(teks()),'_blank','noopener'),'btn sun wide'),
  btn('Salin pesan',()=>navigator.clipboard?.writeText(teks()).then(()=>msg.textContent='Pesan disalin.',()=>msg.textContent='Belum bisa menyalin.'),'btn line wide'),msg,
  card('Sebelum mengirim',list(['Anda memilih sendiri penerimanya. Portal ini tidak menyimpan laporan.','Jangan memotret wajah orang atau menuduh tetangga.','Kalau di rumah sendiri, langsung kuras atau buang airnya.'])),
  card('Setelah dilaporkan',P('Ajak pemilik tempat membersihkan bersama. Cek lagi minggu depan.')))}

const soal=['Ada bak atau ember yang belum dikuras lebih dari seminggu','Ada drum atau tandon tanpa tutup rapat','Ada ban, kaleng, atau botol yang bisa menampung hujan','Alas pot atau dispenser berisi air','Talang atau saluran tersumbat','Banyak pakaian bergantung di kamar','Ventilasi tanpa kasa dan tidur tanpa pelindung','Air vas atau minum burung jarang diganti'];
function risiko(){
 const out=h('div','card'),on=new Set();out.setAttribute('aria-live','polite');
 const show=()=>{const n=on.size,[t,m]=n===0?['Belum ada yang dicentang. Kalau sudah dicek semua, mantap!','semangat']:n<3?['Risiko mulai ada. Bereskan hari ini.','ide']:['Banyak celah. Ajak orang rumah bersih-bersih sekarang.','kaget'];
  out.replaceChildren(say(m,t),h('p','big',`${n} dari ${soal.length} perlu dibereskan`),btn('Buat kartu rencana rumahku',()=>kartu({judul:'Rencana bersih rumahku',mas:m,poin:n?soal.filter((_,i)=>on.has(i)).slice(0,6).map(s=>'Bereskan: '+s):['Cek tempat air setiap minggu','Kuras, tutup, daur ulang']}),'btn sun wide'))};
 const items=soal.map((s,i)=>btn(s,e=>{const b=e.currentTarget;on.has(i)?on.delete(i):on.add(i);b.setAttribute('aria-pressed',on.has(i));show()},'check'));
 items.forEach(b=>b.setAttribute('aria-pressed','false'));show();
 open('Cek risiko rumah',say('catat','Centang yang benar-benar ada di rumahmu. Jawab jujur, tidak ada yang menilai.'),...items,out)}

function ingat(){
 const hari=sel(['Minggu','Sabtu','Jumat']),jam=Object.assign(h('input','pick-rw'),{type:'time',value:'07:00'});
 const unduh=()=>{const x={Minggu:['SU',0],Sabtu:['SA',6],Jumat:['FR',5]}[hari.value],d=new Date();d.setDate(d.getDate()+(x[1]-d.getDay()+7)%7);
  const p=n=>String(n).padStart(2,'0'),s=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${(jam.value||'07:00').replace(':','')}00`;
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Jumantik//ID','BEGIN:VEVENT',`UID:${Date.now()}@jumantik`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART:${s}`,'DURATION:PT15M',`RRULE:FREQ=WEEKLY;BYDAY=${x[0]}`,'SUMMARY:Cek jentik 3M di rumah',`DESCRIPTION:${cfg.situs}`,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Cek jentik','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=Object.assign(h('a'),{href:URL.createObjectURL(new Blob([ics],{type:'text/calendar'})),download:'cek-jentik.ics'});a.click()};
 open('Pengingat mingguan',say('hp','Pasang pengingat di kalender ponsel, supaya tidak lupa.'),field('Hari',hari),field('Jam',jam),btn('Unduh pengingat kalender',unduh,'btn sun wide'),
  card('Cara memakai',list(['Ketuk tombol di atas','Buka berkas yang terunduh','Pilih aplikasi kalender lalu simpan'])),card('Kenapa mingguan?',P('Telur bisa menjadi nyamuk dalam sekitar seminggu. Cek rutin memutusnya lebih dulu.')),card('Saat pengingat berbunyi',list(['Kuras dan sikat','Tutup rapat','Singkirkan barang penampung air'])))}

const darurat=()=>open('Kontak darurat',say('toa','Simpan nomor ini. Semoga tidak perlu, tapi siap itu baik.'),
 card('Darurat Jakarta',P('Untuk keadaan gawat.'),link('Telepon 112','tel:112')),card('Ambulans dan gawat darurat medis',link('Telepon 119','tel:119')),card('Halo Kemenkes',P('Informasi kesehatan.'),link('Telepon 1500567','tel:1500567')),
 card('Fasilitas terdekat',link('Cari puskesmas di peta','https://www.google.com/maps/search/?api=1&query=puskesmas+'+encodeURIComponent(cfg.wilayah+' Jakarta Utara'))),card('Siapkan saat berangkat',list(['Kartu identitas dan kartu jaminan kesehatan','Catatan kapan demam mulai','Daftar obat yang sudah diminum'])));
const kamus=()=>open('Kamus jumantik',say('ide','Istilah yang sering muncul, dijelaskan santai.'),...[['Jumantik','Juru pemantau jentik.'],['Jentik','Anak nyamuk yang hidup di air.'],['DBD','Demam berdarah dengue, penyakit akibat virus dengue.'],['Aedes aegypti','Nyamuk belang penular dengue.'],['PSN','Pemberantasan sarang nyamuk.'],['3M Plus','Menguras, menutup, mendaur ulang, plus perlindungan tambahan.'],['Larvasida','Bahan pembasmi jentik. Pakai sesuai petunjuk.'],['Fogging','Pengasapan untuk nyamuk dewasa, bukan untuk jentik.'],['ABJ','Angka bebas jentik. Portal ini tidak menampilkan angka resminya.']].map(([a,b])=>card(a,P(b))));
const privasi=()=>open('Privasi dan data',say('terimakasih','Data warga bukan untuk dipamerkan.'),
 card('Yang tampil',P('Jumlah rekap pemeriksaan, koordinator, kader, serta foto kegiatan unggahan kader.')),card('Yang tidak tampil',P('Nama, alamat, dan nomor telepon warga.')),
 card('Tersimpan di ponselmu',P('Rekap terakhir, jadwal 3M, dan tanggal demam. Hapus lewat tombol di bawah.'),btn('Hapus data di ponsel ini',e=>{try{localStorage.clear();sessionStorage.clear();e.target.textContent='Sudah dihapus'}catch{e.target.textContent='Belum bisa dihapus'}},'btn line wide')),
 card('Layanan pihak lain',P('WhatsApp, peta, dan telepon mengikuti kebijakan masing-masing.')),card('Foto bermasalah?',P('Sampaikan ke kader atau pengelola agar disembunyikan.')));

const menu=[['kaget','Pendamping demam','Pantau hari sakit',demam],['cari','Lapor jentik','Susun pesan untuk kader',lapor],['catat','Cek risiko rumah','8 titik, 1 menit',risiko],['hp','Pengingat mingguan','Masuk kalender ponsel',ingat],['toa','Kontak darurat','112, 119, puskesmas',darurat],['ide','Kamus jumantik','Istilah tanpa pusing',kamus],['terimakasih','Privasi dan data','Apa yang disimpan',privasi]];
const d=h('dialog','drawer'),x=btn('✕',()=>d.close(),'dx');x.setAttribute('aria-label','Tutup menu');d.setAttribute('aria-label','Menu');
const nav=[['Beranda','beranda'],['Kondisi RW','kondisi'],['Cegah DBD','cegah'],['Akses petugas','petugas']];
d.append(h('div','d-head',h('b','','Menu'),x),h('div','d-nav',...nav.map(([t,k])=>btn(t,()=>{d.close();location.hash=k},''))),
 ...menu.map(([m,t,s,fn],i)=>{const b=btn('',()=>{d.close();fn()},'d-item');b.style.setProperty('--i',i);b.append(img(m),h('span','',h('b','',t),s));return b}));
document.body.append(d);
const burger=btn('',()=>{d.showModal();d.scrollTop=0;burger.setAttribute('aria-expanded','true')},'burger');burger.setAttribute('aria-label','Buka menu');burger.setAttribute('aria-expanded','false');burger.append(h('i'),h('i'),h('i'));
document.querySelector('.top-in').append(burger);
d.onclose=()=>burger.setAttribute('aria-expanded','false');d.onclick=e=>{if(e.target===d)d.close()};d.addEventListener('keydown',e=>e.stopPropagation());addEventListener('hashchange',()=>d.close());addEventListener('popstate',()=>d.close());
})();
