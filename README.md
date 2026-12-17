# JUMANTIK WARAKAS — Public Information PWA

Portal publik informatif untuk pemantauan jentik Kelurahan Warakas, Tanjung Priok, Jakarta Utara.

## Arah desain
- **Premium Playful Public Service**: cerah, ramah, modern, tetapi tetap kredibel.
- Empat area utama: Beranda, Hasil Pemantauan, Edukasi, dan Portal Petugas.
- Identitas maskot kader Jumantik Warakas dari aset proyek sumber dipertahankan.
- Ilustrasi edukasi dan 39 ikon SVG terintegrasi dalam aset lokal.
- Layout responsif untuk ponsel, tablet, dan desktop; navigasi bawah pada layar kecil.
- Mengutamakan rendering ringan: gambar edukasi WebP, lazy loading, CSS tanpa framework besar, dan service worker.

## Jalankan lokal
PWA perlu dijalankan melalui HTTP/HTTPS (bukan membuka `index.html` langsung).

```bash
python -m http.server 8080
```
Buka `http://localhost:8080/jumantik-waraks-public/` jika server dijalankan dari folder induk, atau jalankan server dari folder proyek lalu buka `http://localhost:8080`.

## Struktur
- `index.html` — seluruh halaman dan interaksi antartab.
- `public-data.js` — konfigurasi adaptor endpoint data publik.
- `manifest.webmanifest` — metadata instalasi PWA.
- `sw.js` — cache offline dan pembaruan cache.
- `assets/icons/` — ikon SVG individual dan sprite.
- `assets/mascot/` — ekspresi maskot.
- `assets/*.webp` — ilustrasi edukasi dan lingkungan.

## Integrasi data produksi
Saat ini endpoint sengaja kosong. Antarmuka tidak mengarang angka pemantauan. Untuk menghubungkan data, edit `public-data.js`:

```js
window.JUMANTIK_PUBLIC_CONFIG = {
  endpoint: "https://DOMAIN-ANDA/api/public/jumantik",
  headers: {},
  refreshMs: 60000,
  transform: payload => payload
};
```

Endpoint mengembalikan bentuk berikut:

```json
{
  "updated_at": "2026-12-18T08:00:00+07:00",
  "summary": {
    "inspected": 120,
    "negative": 110,
    "positive": 10,
    "abj": 91.7
  },
  "records": [
    {
      "period": "Desember 2026",
      "area": "RW 01 / RT 03",
      "inspected": 24,
      "result": "negative"
    }
  ]
}
```

Ketentuan:
1. Angka ABJ dan denominator harus mengikuti definisi resmi yang digunakan pengelola program.
2. Endpoint hanya boleh mengirim agregat publik yang sudah disetujui.
3. Jangan pernah mengirim nama warga, nomor telepon, alamat rumah, koordinat rumah, atau identitas kader/warga.
4. Jangan menaruh Supabase `service_role` key atau rahasia server di JavaScript browser.
5. Gunakan Edge Function/API server-side atau view dengan RLS yang diuji. Terapkan rate limit dan validasi input.
6. Refresh 60 detik adalah polling, bukan realtime. Realtime sejati memerlukan rancangan backend dan kebijakan publikasi tersendiri.

## Tautan aplikasi petugas
Tautan koordinator dan kader yang sudah ada pada `index.html` dipertahankan dari proyek sebelumnya. Verifikasi URL produksi dan hak akses sebelum publikasi.

## Deploy
Unggah seluruh isi folder proyek ke hosting statis HTTPS seperti Vercel, Netlify, atau Cloudflare Pages. Jangan mengubah struktur relatif `assets/`, `manifest.webmanifest`, dan `sw.js`.

## Checklist QA sebelum rilis
- [ ] Uji Android low-end dan jaringan lambat.
- [ ] Uji iOS Safari (Add to Home Screen) dan desktop.
- [ ] Uji semua tab, tombol, pencarian, filter, back/forward browser.
- [ ] Uji offline setelah kunjungan pertama.
- [ ] Uji pembaruan service worker setelah deploy versi baru.
- [ ] Pastikan endpoint HTTPS, RLS, dan data agregat aman.
- [ ] Pastikan angka dan definisi ABJ disetujui penanggung jawab.
- [ ] Jalankan Lighthouse (Performance, Accessibility, Best Practices, SEO).
- [ ] Verifikasi URL portal petugas dan kanal bantuan resmi.

## Batasan yang diketahui
Paket ini merupakan frontend PWA yang dapat dijalankan dan dipasang setelah deploy HTTPS. Koneksi ke database operasional belum diklaim aktif karena skema/API Supabase yang benar belum disediakan atau diverifikasi dalam paket sumber. Ilustrasi siklus hidup nyamuk perlu ditinjau oleh penanggung jawab kesehatan sebelum dipakai sebagai materi edukasi resmi.
