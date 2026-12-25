# Laporan Audit — Portal Jumantik Warakas

Cakupan: file `jumantik-waraks-portal-simple.html` (splash, intro, beranda 2 pilihan, halaman distribusi APK/PWA + QR).
File ini **tidak berisi** halaman Admin / Koordinator / Kader, login, maupun Supabase, jadi audit per-role (poin 10) tidak bisa dilakukan di sini.

## 1. Temuan (sebelum) dan perbaikan yang diterapkan
| Tingkat | Temuan | Perbaikan |
|---|---|---|
| Critical | Halaman 1,5 MB: logo PNG 346 KB tertanam 3x + semua gambar base64 di HTML (tidak bisa di-cache) | Aset dipisah ke `assets/` (logo WebP, 1 salinan). HTML 1,57 MB → 29 KB; total 1,57 MB → ±0,55 MB |
| High | Tombol Kembali Android keluar dari portal (navigasi tanpa riwayat) | Navigasi berbasis hash (`#beranda`, `#aplikasi`), Kembali & deep link berfungsi |
| High | Teks 8–11 px di banyak tempat (label, footer, deskripsi) | Minimum 12 px (caption), isi 14–16 px, judul 26–60 px fluid |
| High | Kontras gagal WCAG AA (3,99 / 4,06 / 4,32) | Warna diganti: 4,89–6,36 (dihitung) |
| High | Footer intro berwarna putih di atas gradien terang (berisiko tak terbaca) | Footer diberi pita gradien biru-hijau (5,16) |
| High | Pesan untuk pengunjung berisi istilah developer ("isi DISTRIBUTION_URLS di index.html") | Pesan sederhana; detail developer hanya di `console.warn` |
| Medium | Poster berupa gambar: teks kecil di HP | Ditambah blok "Pilih sesuai peran Anda" dengan 4 tombol 52 px; hotspot poster dipertahankan |
| Medium | Tombol < 44 px (9 buah di 9 viewport) | 0 tombol < 44 px (di luar hotspot poster) |
| Medium | Splash 7,9 dtk, 34 nyamuk + banyak filter blur/drop-shadow, animasi tak berhenti | 4,6 dtk, ketuk untuk lewati, 14–24 nyamuk, filter berat dibuang, loop tak berhenti dibuang |
| Medium | Tanpa `<main>`, `h1` di halaman distribusi, fokus hilang saat pindah layar; splash `role=presentation` ber-label | Landmark `main`, `h1`, fokus ke judul, splash `aria-hidden` |
| Medium | `viewport-fit=cover` tanpa safe-area; tanpa fallback `dvh` | Safe-area di semua tepi, `100vh` + `100dvh` |
| Low | ±50% CSS mati (desain lama tak terpakai), handler URL ganda | Dibuang / disatukan (`data-route`) |
| Low | Gambar tanpa ukuran, favicon base64 di head | `width/height`, `decoding`, `loading=lazy` untuk poster, favicon file |
| Low | Tidak ada manifest/service worker | `manifest.webmanifest`, `sw.js` (cache + fallback offline), ikon 192/512/maskable |

## 2. Hasil pengujian (Chromium headless, Playwright)
**Responsif** — 9 viewport (320×640 … 1366×768) × 3 layar:
- Overflow horizontal / elemen keluar layar: 0 sebelum dan sesudah.
- Teks terkecil: 8 px → 12 px. Tombol < 44 px: 9 → 0. Error konsol: 0.

**Interaksi** (390×844): Lanjutkan → Beranda → Aplikasi OK; Kembali ×2 OK; deep link `#aplikasi` OK; tombol unduh menampilkan toast bahasa sederhana; menu terbuka dan tertutup dengan Esc; splash hilang < 5,5 dtk.

**PWA**: service worker terdaftar otomatis; halaman termuat saat offline (diuji dengan `goto`, gambar ikut termuat).

**Performa (lab, CPU 4× lebih lambat, localhost)**: CLS 0,016 → 0; DOM 330 → 109–219 simpul; FCP sesudah 308 ms; transfer dokumen 1531 KB → 29 KB.

## 3. Belum selesai / tidak diukur
- **Lighthouse tidak dijalankan** (alat tidak tersedia); skor ≥ 90/95 belum terbukti. LCP sesudah tidak terbaca oleh pengamat (tertutup splash), jadi tidak diklaim.
- Font Plus Jakarta Sans / Inter / Manrope **tidak dipasang** (tanpa internet untuk mengunduh); memakai font sistem (Roboto di Android).
- Tidak diuji di perangkat Android nyata, keyboard virtual, atau jaringan lambat sungguhan.
- URL distribusi (`DISTRIBUTION_URLS`) masih kosong — tombol hanya menampilkan toast sampai diisi.
- Teks pada gambar poster tetap raster (alt panjang tersedia); hotspot poster di HP kecil masih < 44 px, diimbangi tombol baru.
- Label "KELURAHAN WARAKAS" di header disembunyikan di layar < 480 px; splash dipersingkat (keputusan desain — mudah dikembalikan).
- Notifikasi pembaruan service worker belum ada; naikkan `V` di `sw.js` setiap rilis.
- Halaman role (Admin/Koordinator/Kader), login, dan Supabase: di luar file ini.

Status: tidak ada temuan Critical/High yang tersisa **pada file ini**, tetapi karena Lighthouse dan uji perangkat nyata belum dilakukan, jangan dinyatakan "siap produksi" sebelum itu.

## 4. Pembaruan tema (font tebal, komponen glossy, animasi)
- Judul: weight 900, isi putih/kuning dengan outline biru tua + bayangan bawah (outline memakai `text-shadow`, tanpa gambar).
- Komponen timbul & glossy dengan warna berbeda: tombol Lanjutkan (oranye), kartu Cek Pemantauan (biru), kartu Download (hijau), tombol Koordinator (oranye / biru), tombol Kader (hijau / ungu). Efek memakai gradien + bayangan lapis + kilap statis (tanpa blur, tanpa gambar), tombol menekan ke bawah saat disentuh.
- Perpindahan layar: komponen muncul bertahap (selang 70 ms, naik + fade), juga setelah splash selesai.
- Animasi hidup yang ringan (hanya transform/opacity): ilustrasi mengambang, halo bernapas, 2 gelembung warna melayang di latar, kilau melintas di tombol Lanjutkan, ikon dan panah kartu bergerak pelan. Semua mati otomatis bila perangkat memilih "kurangi gerakan".
- Bug lama ikut diperbaiki: aturan `main{...}` bawaan memberi kotak putih dan `overflow:hidden` pada semua `<main>`; kini hanya berlaku untuk poster.
- Uji tumpang tindih (7 viewport × 3 layar): 0 teks saling menimpa, 0 teks tertutup komponen, 0 overflow, 0 error konsol. Catatan: toast pesan muncul sementara (4 detik) di bawah layar dan bisa menutupi konten sesaat.

## Update v5 — UX saat di-scroll
- Dibuang: listener `touchmove` non-passive (penyebab scroll tersendat); anti pull-to-refresh cukup via `overscroll-behavior: contain`.
- Header menempel (sticky) + blur, mengecil & berbayangan setelah digulir; bar progres baca di atas layar.
- Tombol "Kembali ke atas" muncul setelah ±1 layar.
- Konten di bawah layar muncul bertahap saat didekati (IntersectionObserver).
- Maskot menepi/memudar saat scroll agar tidak menutupi konten.
- Animasi dekoratif dijeda saat scroll; poster punya placeholder (tanpa lompatan layout).
- Posisi scroll tiap layar diingat saat tombol Kembali.

## Update v6 — tema warna & batas scroll
- Tema "Laut & Daun": navy #0b2f4f, biru #0b6fb3, hijau #0e9f6e, aksen amber #f5a524, latar #eaf3f7 (theme-color & manifest ikut diperbarui).
- Kartu menu: border 2px, strip warna 8px di kiri, ikon & panah berwarna; kartu peran di halaman aplikasi bergaris atas tegas.
- Tanpa area kosong: latar html/body/semua layar satu warna, `overscroll-behavior:none` (tanpa bounce/tarik kosong), `content-visibility` dibuang, konten muncul 20% sebelum masuk layar, ruang aman di bawah halaman aplikasi.

## Update v7 — halaman unduh aplikasi dirombak
Poster gambar diganti halaman native: hero, kartu peran (Koordinator/Kader) dengan tombol APK & PWA, penjelasan APK vs PWA, panduan pasang bertab (Android / PWA-iPhone), FAQ accordion, tombol bagikan, nav chip sticky dengan penanda posisi. Tombol yang URL-nya belum diisi di `DISTRIBUTION_URLS` otomatis diberi lencana "Segera" (otomatis hilang setelah URL diisi). Poster.webp tidak lagi dipakai.

## Update v8 — tema gradien hijau–biru muda & efek ketuk
Gradien #0a9f6e → #14a3a8 → #1a8fd0 di tombol, hero, nomor bagian, chip aktif, tab, ikon, progres, kartu bagikan, footer. Efek ketuk: riak gradien dari titik sentuh, tombol menekan (mengecil + cahaya), panah bergeser, tab "pop", kartu peran berpendar; semua mati pada pengaturan "kurangi gerakan".

## Update v9
- URL PWA diisi (Kader & Koordinator); halaman unduh disederhanakan: satu tombol "Buka Aplikasi" per peran, tanpa APK/tab.
- Seksi "Jangan lupa aktivasi" + maskot pengeras suara; maskot lebih besar, bubble berwarna (gradien hijau-biru, kuning untuk pengingat aktivasi).
- Kartu menu & peran timbul (3D) dan berubah warna saat di-tap.
- Splash ±7,4 dtk (dapat dilewati dengan ketuk), transisi keluar 1,5 dtk; konten halaman utama masuk perlahan (1 dtk, bertahap, blur-ke-jelas); maskot muncul setelahnya.

## Update v9c
Bubble maskot: kuning halus, teks hitam tebal. Maskot bicara otomatis tiap ±9 dtk (tips Jumantik; di halaman aplikasi berselang-seling dengan pengingat aktivasi), jeda saat scroll/seret/tab tersembunyi.

## Update v10
- Halaman aplikasi dipecah per tab (Pilih peran / Aktivasi / Tanya jawab / Bagikan), tinggi halaman 844–1598 px (sebelumnya ±3100); tombol "Lanjut" antar tab.
- Maskot menjelaskan dengan bahasa sederhana saat tab, kartu peran, langkah, tanya jawab, kartu aktivasi, tombol bagikan, dan catatan beranda diketuk.
- Performa/stabilitas scroll: backdrop-filter blur dibuang, animasi latar abadi dibuang, header tidak lagi berubah ukuran saat scroll (penyebab lompatan), blur pada animasi masuk dibuang, `contain` pada kartu.

## Update v10b
Maskot tetap merespons saat area tanpa penjelasan diketuk (petunjuk acak sesuai layar); tombol/tab "Panduan aktivasi"; tautan bagikan = https://jumantik-warakas.my.id.
