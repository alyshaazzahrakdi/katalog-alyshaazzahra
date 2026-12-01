// Identitas toko. Ganti dengan data usahamu (lihat lembar kustomisasi).
export const toko = {
  nama: "Toko Beans Coffe",
  tagline: "Beans Terbaik untuk temani harimu, siap dipesan lewat WhatsApp.",
  // Format internasional tanpa tanda + dan tanpa angka 0 di depan. Contoh: 6281234567890
  nomorWhatsApp: "6282119369226",
  alamat: "Jl. merdeka",
  jamBuka: "Setiap hari, 08.00–20.00",
};

/**
 * Menormalkan nomor WhatsApp ke format digit internasional tanpa tanda + atau awalan 0.
 */
export function normalisasiNomorWhatsApp(nomor) {
  const digit = String(nomor ?? "").replace(/\D/g, "");
  if (!digit) return "";
  return digit.startsWith("0") ? `62${digit.slice(1)}` : digit;
}
