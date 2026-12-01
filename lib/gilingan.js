export const PILIHAN_GILINGAN_STANDAR = [
  "Bean / Biji",
  "Fine / Halus",
  "Medium / Sedang",
  "Coarse / Kasar",
];

function bersihkanDaftarGilingan(daftar) {
  const hasil = [];
  const sudahAda = new Set();

  for (const item of daftar) {
    const teks = String(item ?? "").trim();
    if (!teks || teks.length > 100) continue;
    const kunci = teks.toLowerCase();
    if (sudahAda.has(kunci)) continue;
    sudahAda.add(kunci);
    hasil.push(teks);
  }

  return hasil;
}

/**
 * Mengambil daftar pilihan Grind / Giling produk dalam bentuk array string yang bersih.
 */
export function daftarGilinganProduk(produk) {
  const sumber = produk?.gilingan;
  if (Array.isArray(sumber)) {
    return bersihkanDaftarGilingan(sumber);
  }

  if (typeof sumber === "string") {
    const teks = sumber.trim();
    if (!teks) return [];
    try {
      const parsed = JSON.parse(teks);
      if (Array.isArray(parsed)) {
        return bersihkanDaftarGilingan(parsed);
      }
    } catch {
      return parseGilinganTeks(teks);
    }
  }

  return [];
}

/**
 * Memecah teks pilihan/keterangan Grind / Giling (dipisah koma, titik koma, atau baris baru).
 */
export function parseGilinganTeks(teks) {
  return bersihkanDaftarGilingan(
    String(teks ?? "")
      .split(/[\r\n,;]+/)
      .map((item) => item.trim()),
  );
}

/**
 * Menggabungkan pilihan checkbox standar dan keterangan Grind / Giling tambahan dari form admin.
 */
export function parseGilinganForm(formData) {
  const pilihan = formData.getAll("gilingan_pilihan").map((item) => String(item ?? "").trim());
  const tambahan = parseGilinganTeks(formData.get("gilingan_tambahan"));
  return bersihkanDaftarGilingan([...pilihan, ...tambahan]);
}
