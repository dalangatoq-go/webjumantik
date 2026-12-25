# Jumantik Warakas — PWA publik

Tab: Beranda, Kondisi RW (data server), Cegah DBD. Akses petugas lewat tautan di bagian bawah.
Daerah lain: ubah `public-data.js`, logo/ikon, teks di `index.html`, manifest, dan sediakan endpoint berformat sama.

## File
- `index.html`, `app.css`, `app.js` — antarmuka
- `public-data.js` — alamat sumber data
- `sw.js`, `manifest.webmanifest` — PWA (naikkan nama cache di `sw.js` saat aset gambar berubah)

## Data
Edge Function `public-jumantik` (Supabase "jumantik 2027"), tidak diubah pada versi ini.
Diambil saat dibuka, tiap 60 detik, dan saat kembali online (polling, bukan realtime).
Jumlah koordinator & kader: Edge Function `public-statistik` (angka saja), diambil tiap 30 detik saat layar terlihat (`stats.js`).
Rekap terakhir disimpan di perangkat untuk mode offline. ABJ sengaja tidak ditampilkan.

## Deploy
Unggah seluruh isi folder ke hosting statis HTTPS (mis. Vercel).

## Cek sebelum rilis
- [ ] Data tampil di domain asli pada ponsel Android
- [ ] Pasang ke layar utama dan uji offline
- [ ] Isi edukasi dan tanda bahaya disetujui petugas puskesmas
