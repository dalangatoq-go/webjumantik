/* Isi tambahan bermaskot untuk setiap halaman */
(()=>{'use strict';
const {h,P,btn,kartu}=window.JW,$=s=>document.querySelector(s);
/* kunci: [maskot, sapaan, [judul, penjelasan]...] */
const B={
kuras:['gelas','Ganti air saja belum cukup. Telur bisa tetap menempel!',['Kapan?','Seminggu sekali. Pilih hari tetap, misalnya Minggu pagi.'],['Alat','Sikat, sabun, dan sedikit tenaga. Gosok dinding sampai sudut.'],['Jangan lupa','Tempat minum burung, vas, dan penampung dispenser.']],
tutup:['larang','Nyamuk cuma butuh celah kecil.',['Cek tutup','Pastikan rapat, tidak retak, dan tidak miring.'],['Habis ambil air','Langsung tutup lagi. Kebiasaan kecil ini penting.'],['Sulit ditutup?','Kuras rutin, atau pakai larvasida sesuai petunjuk petugas.']],
daur:['semangat','Barang bekas bisa jadi kolam mini setelah hujan.',['Cari','Ban, kaleng, botol, gelas plastik, dan ember pecah.'],['Pilih','Pakai lagi, setor ke bank sampah, atau buang tertutup.'],['Balikkan','Wadah yang masih disimpan diletakkan terbalik.']],
data:['grafik','Angka itu teman, bukan hakim. Ayo baca bareng.',['Pemeriksaan','Catatan cek rumah. Satu rumah bisa dicek lebih dari sekali.'],['Ada jentik','Tanda wadah perlu segera dibersihkan, bukan untuk menyalahkan.'],['Nol temuan','Bagus, tapi tetap cek. Belum tentu semua rumah sudah diperiksa.']],
kader:['catat','Kenalan dengan para penjaga lingkungan.',['Kunjungan','Sapa, minta izin, lalu lihat tempat air bersama pemilik rumah.'],['Catatan','Hasil dicatat lewat aplikasi. Identitas warga tidak tampil di sini.'],['Kamu bisa bantu','Sambut kader dan tunjukkan sudut yang sering terlewat.']],
bahaya:['kaget','Tetap tenang, tapi jangan tunda.',['Demam','Segera periksa. Beri minum yang cukup.'],['Obat','Parasetamol sesuai aturan pakai. Hindari ibuprofen atau aspirin tanpa saran dokter.'],['Fase genting','Demam turun belum tentu sembuh. Pantau terus tanda bahaya.']],
nyamuk:['ide','Kenali lawanmu, lalu potong jalannya.',['Waktu menggigit','Umumnya pagi dan sore hari.'],['Telur tahan kering','Bisa bertahan berbulan-bulan, jadi dinding wadah perlu disikat.'],['Fogging','Hanya menyasar nyamuk dewasa. Jentik tetap harus dibersihkan.']],
plus:['halo','3M sudah oke. Tambah “Plus” biar makin aman.',['Pelindung','Kelambu, kasa ventilasi, atau obat antinyamuk.'],['Kamar rapi','Jangan menumpuk pakaian bergantung.'],['Air sulit dikuras','Larvasida sesuai petunjuk, atau ikan pemakan jentik.']],
mitra:['cinta','Dukungan kecil terasa besar di lapangan.',['Mulai dari mana?','Ngobrol dulu soal kebutuhan kader dan wilayah.'],['Transparan','Portal menampilkan rekap tanpa identitas warga.'],['Bentuk lain','Relawan edukasi atau kegiatan bersih lingkungan.']],
app:['hp','Satu ketukan, langsung terbuka dari layar utama.',['Hemat','Tidak perlu toko aplikasi.'],['Offline','Rekap terakhir masih bisa dilihat tanpa internet.'],['Berbagi','Buat kartu ajakan untuk grup warga.']]};
const match=[[/Menguras|Bak|Dispenser|Pot|Jadwal|Periksa/,'kuras'],[/Menutup|Drum/,'tutup'],[/daur|Barang|Talang/i,'daur'],[/RW|Pemeriksaan|jentik$|Ringkasan|Rincian|Jangkauan|Temuan|Tempat jentik|Bandingkan/i,'data'],[/Kader|Koordinator|petugas|kegiatan|Tindakan|Tentang/i,'kader'],[/bahaya/i,'bahaya'],[/Siklus|Buru|Tanya/,'nyamuk'],[/mencegah/i,'plus'],[/mitra/i,'mitra'],[/Pasang/,'app']];
function blok(key,title){const [m,sapa,...items]=B[key];
 const box=h('div','isi',h('div','say',Object.assign(h('img'),{src:`assets/mascot/${m}.webp`,alt:''}),h('p','',sapa)),...items.map(([a,b],i)=>{const d=h('details','card',h('summary','',a),P(b));d.open=!i;return d}));
 if(title)box.append(btn('Jadikan kartu (bagikan atau unduh)',()=>kartu({judul:title,mas:m,poin:items.map(([a,b])=>`${a}: ${b}`)}),'btn sun'));return box}
const sheet=$('.sheet');
new MutationObserver(()=>{if(sheet.hidden)return;const t=sheet.querySelector('.s-head h2').textContent,body=sheet.querySelector('.s-body');
 if(t==='Bagikan info'||body.querySelector('.isi,.lengkap'))return;const k=match.find(([r])=>r.test(t))?.[1]||'nyamuk';body.append(blok(k,t));
 if(k==='mitra'){const a=body.querySelector('.actions.no-print');a?.querySelectorAll('button').forEach(b=>b.remove());a?.append(btn('Unduh atau bagikan profil',()=>kartu({judul:`Mari dukung Jumantik ${window.JUMANTIK_PUBLIC_CONFIG.wilayah}`,mas:'cinta',poin:['Kader memeriksa tempat air di rumah warga','Rekap terbuka tanpa identitas warga','Perlengkapan kader: senter, rompi, alat bantu','Edukasi warga: poster dan penyuluhan','Keberlanjutan digital aplikasi']}),'btn line'))}
}).observe(sheet,{attributes:true,attributeFilter:['hidden']});
$('#beranda .method').before(blok('kader','Sambut kader di rumahmu'));
$('#kondisi .foot-note').before(blok('data'));
$('#cegah .wrap').append(blok('plus','3M Plus di rumahku'),blok('nyamuk','Kenali nyamuk DBD'));
$('#petugas .wrap').append(blok('kader'));
})();
