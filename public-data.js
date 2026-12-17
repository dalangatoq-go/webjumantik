/*
 * KONFIGURASI SUMBER DATA PUBLIK JUMANTIK WARAKAS
 *
 * Hubungkan endpoint API / Supabase Edge Function yang sudah menerapkan
 * kebijakan publikasi data dan hanya mengembalikan data agregat yang aman.
 * Jangan menaruh service_role key atau secret Supabase di frontend.
 *
 * Bentuk JSON yang diharapkan:
 * {
 *   "updated_at": "2026-12-18T08:00:00+07:00",
 *   "summary": { "inspected": 120, "negative": 110, "positive": 10, "abj": 91.7 },
 *   "records": [
 *     { "period": "Desember 2026", "area": "RW 01 / RT 03", "inspected": 24, "result": "negative" }
 *   ]
 * }
 * result hanya "negative" atau "positive". Jangan sertakan nama warga,
 * alamat rumah, nomor telepon, atau identitas pribadi.
 */
window.JUMANTIK_PUBLIC_CONFIG = {
  endpoint: "", // Isi URL HTTPS endpoint publik setelah skema database diverifikasi.
  headers: {},
  refreshMs: 60000,
  transform: payload => payload
};
