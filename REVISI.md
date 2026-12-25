# Revisi portal publik v16

Kerangka asli dipertahankan: Beranda, Kondisi RW, Cegah DBD, akses petugas.

## Diubah
- Beranda: bagian foto kegiatan kader (tersembunyi bila belum ada foto yang disetujui).
- Pratinjau tautan (og + assets/og.jpg), angka donat hijau bila 0 jentik, cache sw v16.

## Supabase (sudah diterapkan)
- Tabel baru `galeri_publik` (RLS aktif, tanpa akses anon), berisi kandidat foto, semua `aktif=false`.
- Edge function baru `public-galeri` (tanpa JWT): maksimal 8 foto `aktif=true`, tautan berlaku 1 jam.
- `public-jumantik`, tabel lama, dan bucket tidak diubah.

## Menayangkan / menarik foto
1. Table Editor > galeri_publik; `path` menunjuk file di Storage > feed-media.
2. Lihat fotonya. Bila layak, set `aktif` = true (judul bisa diubah, jangan memuat nama/alamat).
3. Menarik: set `aktif` = false. Tautan yang sudah terbit tetap hidup sampai 1 jam.
Foto baru: tambah baris berisi `path` file dari feed-media.

## Sisa pekerjaan
- Setujui foto (tanpa wajah anak, nama, alamat; yang terlihat setuju).
- Unggah ke hosting, uji di ponsel Android.
- Mengelola galeri dari PWA admin belum dibuat.

## v17
- `fx.js`: tiap komponen yang diketuk membuka halaman sendiri; tombol Kembali (termasuk Android) kembali ke posisi semula; tidak ada yang memindahkan tab.
- Daftar centang interaktif, riak ketuk, muncul saat digulir, animasi halaman.
- Pengecualian: tombol "Buka aplikasi petugas" tetap membuka aplikasi petugas (agar tidak buntu).
- Centang tidak disimpan.

## v18
- Menu Jelajahi (`menu.js`): Temuan lapangan, Aksi kader, Jangkauan, Jadwal 3M, Tanya jawab, Bagikan.
- Kartu bagikan 1080x1350 berisi rekap aktual, temuan teratas, jumlah kader/RT, dan alamat situs.
- Edge function baru `public-wawasan` (agregat saja: tanpa nama, alamat, koordinat, atau data demam). Tidak ada tabel yang diubah.

### Sebelum produksi
- Uji di ponsel Android asli (bagikan gambar, pasang, offline).
- Minta persetujuan puskesmas/kelurahan atas angka yang dipublikasikan dan isi edukasi.
- Pratinjau tautan WhatsApp memakai assets/og.jpg yang statis (tanpa angka aktual).
- Endpoint publik tanpa pembatas laju.

## v19
- `mitra.js`: halaman "Untuk instansi & mitra" (angka aktual, cara kerja, bukti foto, bentuk dukungan, simpan PDF) dan menu Galeri kegiatan.
- Sisa: isi `kontak`; setujui foto (galeri_publik.aktif=true); sesuaikan bentuk dukungan (masih usulan); uji cetak PDF di Android.
- Yang dijaga: tiga tab asli, tanpa identitas warga, foto hanya yang disetujui.

## v20
- Splash 7 detik, tidak bisa dilewati, sekali per sesi (sessionStorage; ditandai setelah selesai). Muat ulang/tarik-segarkan sesudahnya tidak menampilkannya lagi.
- Sesi baru (aplikasi/tab ditutup lalu dibuka) menampilkannya lagi.

## v21
- `studio.css` + `studio.js`: hero air hidup (jentik berenang, riak), ombak, bentuk organik, menu asimetris, kartu miring saat disentuh, permainan "Buru jentik".
- Kembali ke desain lama: hapus dua baris studio di index.html.
- Belum diuji kelancaran di HP kelas bawah.

## v22
- Hero menjadi carousel 3 slide (`hero.js`): geser, progres, jeda, putaran 6 detik, transisi tetes air. Berhenti saat halaman detail terbuka; "kurangi gerakan" mematikan putar otomatis.
- Fakta "sekitar seminggu" perlu disetujui petugas puskesmas.
- Ilustrasi beresolusi kecil; ganti dengan versi lebih besar bila tampak kurang tajam.

## v23
- `polish.js`: kepala visual hidup di tab Kondisi RW, Cegah DBD, petugas, dan halaman detail.
- Halaman baru: Siklus hidup nyamuk, Bandingkan RW. Interaksi: cari tanya jawab, titik proporsi, pindah hari, rincian ringkasan.
- Teks tahap siklus nyamuk perlu disetujui petugas puskesmas.

## v24 (menggantikan aturan persetujuan per foto)
- Beranda: sorotan foto acak (8 foto), ganti tiap 6 detik, set baru tiap 5 menit, foto tidak terpotong.
- Sumber: unggahan Feed kader (bucket feed-media). bukti-foto TIDAK dipakai.
- **Foto tayang otomatis** 24 jam setelah diunggah. Yang dilaporkan di Feed atau dihapus tidak tampil.
- Sembunyikan satu foto: galeri_publik, baris dengan path tersebut, `sembunyi` = true (buat barisnya bila belum ada).
- Matikan seluruh galeri: galeri_pengaturan, `tayang` = false. Ubah jeda: `jeda_jam`.
- Perubahan berlaku sekitar 1 menit; tautan foto yang sudah terbit hidup sampai 1 jam.
- Kolom `aktif` tidak dipakai lagi.
- Kader perlu diberi tahu bahwa foto Feed tampil di web publik.

## v25 — desain ulang + jumlah koordinator & kader
- Desain baru (`app.css`; `studio.css` dan `hero.js` dihapus). Hero tunggal tanpa carousel dan tanpa indikator; pesan slide 3 jadi bagian sendiri.
- Bilah waktu di sorotan foto dan bilah muat di layar pembuka dihapus; kerangka muat sementara pada gambar.
- `stats.js` + fungsi baru `public-statistik` (hanya baca). Tabel, RLS, dan fungsi lama tidak diubah.
- Huruf Bricolage Grotesque & Plus Jakarta Sans disimpan di `assets/fonts` (jalan saat offline).
- Cache sw v25.

## v26
- Bilah bawah menjadi dok melayang mengilap dengan penanda aktif meluncur.
- Efek glossy pada tombol, ubin RW, pilihan aktif, ajakan mitra, titik kader. Cache sw v26.

## v27
- Hero carousel 4 adegan (hero.js), studio kartu bercap PNG/PDF (kartu.js), isi bermaskot (isi.js), v27.css. Cache sw v27.
- Teks kesehatan baru perlu disetujui petugas puskesmas.

## v28
- Splash baru (splash.css): tetes air, riak, logo transparan berkilau, maskot. Cache sw v28.

## v29
- Pop-up bergantian satu kali per sesi (popup.js, popup.css): 7 kartu, maskot interaktif, tombol X. Cache sw v29.
- Teks kesehatan pop-up perlu disetujui petugas puskesmas.

## v30
- Kartu akses petugas, pengingat maskot (petugas.js), mode ringan + penambal browser lama (compat.js). Cache sw v30.

## v31
- Header terang berlogo transparan, menu hamburger, 7 halaman layanan (menu2.js, header.css). Cache sw v31.
- Panduan demam dan nomor darurat perlu disetujui petugas puskesmas.

## v32
- Tombol WhatsApp dengan caption ajakan di studio kartu; alamat www; perbaiki tombol bagikan ganda. Cache sw v32.
