/*
 * Pengaturan wilayah dan sumber data. Untuk daerah lain, cukup ganti isi file ini
 * (serta logo/ikon di folder assets).
 * Sumber data hanya boleh mengirim rekap agregat, tanpa identitas warga.
 * Jangan menaruh service_role key atau rahasia lain di sini.
 */
window.JUMANTIK_PUBLIC_CONFIG = {
  endpoint: "https://wkldfxdehvqkxoyvwuzp.supabase.co/functions/v1/public-jumantik",
  galeri: "https://wkldfxdehvqkxoyvwuzp.supabase.co/functions/v1/public-galeri",
  wawasan: "https://wkldfxdehvqkxoyvwuzp.supabase.co/functions/v1/public-wawasan",
  statistik: "https://wkldfxdehvqkxoyvwuzp.supabase.co/functions/v1/public-statistik",
  // Kontak pengelola, mis. "https://wa.me/62xxxxxxxxxx"
  kontak: "",
  refreshMs: 60000,
  wilayah: "Warakas",
  lokasi: "Tanjung Priok, Jakarta Utara",
  situs: "https://jumantik-warakas.my.id"
};
