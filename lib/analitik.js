function bulatkanHargaDiskon(harga) {
  if (harga <= 1000) return Math.max(0, Math.round(harga));
  return Math.max(0, Math.round(harga / 500) * 500);
}

/**
 * Menghitung rekomendasi pemberian diskon per produk berdasarkan kunjungan, klik WA, penjualan, dan stok.
 */
export function analisaDiskonProduk(produk) {
  const harga = Number(produk.harga ?? 0);
  const hargaDiskonSaatIni = Number(produk.harga_diskon ?? 0);
  const punyaDiskon = hargaDiskonSaatIni > 0 && hargaDiskonSaatIni < harga;
  const persenDiskonSaatIni = punyaDiskon ? Math.round(((harga - hargaDiskonSaatIni) / harga) * 100) : 0;
  const stok = Number(produk.stok ?? 0);
  const terjual = Number(produk.terjual ?? 0);
  const kunjungan = Number(produk.kunjungan ?? 0);
  const klikWa = Number(produk.klikWa ?? 0);
  const interaksi = kunjungan + klikWa;
  const aktif = produk.aktif !== false;

  if (!aktif || produk.status === "habis" || stok <= 0) {
    return {
      prioritas: "tidak_disarankan",
      label: "Stok habis / nonaktif",
      persenSaran: 0,
      hargaSaran: null,
      alasan: "Stok produk sedang kosong atau produk nonaktif. Tambah stok terlebih dahulu sebelum memberi promo.",
    };
  }

  if (punyaDiskon) {
    const perluEvaluasi = terjual >= 5 && stok <= 5;
    return {
      prioritas: "sudah_diskon",
      label: `Diskon aktif (${persenDiskonSaatIni}%)`,
      persenSaran: persenDiskonSaatIni,
      hargaSaran: hargaDiskonSaatIni,
      alasan: perluEvaluasi
        ? "Produk laris dan stok mulai menipis. Pertimbangkan mengakhiri diskon agar margin tetap terjaga."
        : "Diskon sedang aktif. Pantau perubahan klik WhatsApp dan jumlah terjual untuk menilai efektivitas promo.",
    };
  }

  if ((interaksi >= 3 && terjual === 0) || (stok >= 10 && terjual <= 2)) {
    const persen = stok >= 15 && terjual === 0 ? 20 : 15;
    const hargaSaran = bulatkanHargaDiskon(harga * (1 - persen / 100));
    return {
      prioritas: "tinggi",
      label: "Prioritas tinggi",
      persenSaran: persen,
      hargaSaran: hargaSaran < harga ? hargaSaran : null,
      alasan: interaksi >= 3 && terjual === 0
        ? `Sudah menarik ${kunjungan} kunjungan dan ${klikWa} klik WA, tetapi belum ada penjualan. Diskon ${persen}% dapat mempercepat keputusan beli.`
        : `Stok masih menumpuk (${stok} unit) dengan penjualan baru ${terjual}. Diskon ${persen}% membantu mempercepat perputaran stok.`,
    };
  }

  if (interaksi <= 2 && terjual <= 2) {
    const persen = 10;
    const hargaSaran = bulatkanHargaDiskon(harga * (1 - persen / 100));
    return {
      prioritas: "sedang",
      label: "Dorong trafik",
      persenSaran: persen,
      hargaSaran: hargaSaran < harga ? hargaSaran : null,
      alasan: `Baru memiliki ${kunjungan} kunjungan dan ${klikWa} klik WA. Promo ringan ${persen}% cocok untuk menarik perhatian pembeli.`,
    };
  }

  return {
    prioritas: "pertahankan",
    label: "Pertahankan harga",
    persenSaran: 0,
    hargaSaran: null,
    alasan: `Performa sudah sehat (${terjual} terjual, ${klikWa} klik WA). Pertahankan harga normal untuk menjaga margin keuntungan.`,
  };
}

/**
 * Menggabungkan data produk, kunjungan, dan klik WhatsApp lalu mengurutkannya sesuai pilihan.
 */
export function susunAnalitikProduk(daftarProduk, daftarKunjungan = [], daftarKlikWa = [], urutan = "terbanyak") {
  const hitungKunjungan = new Map();
  for (const item of daftarKunjungan) {
    if (!item?.produk_id) continue;
    hitungKunjungan.set(item.produk_id, (hitungKunjungan.get(item.produk_id) || 0) + 1);
  }

  const hitungKlikWa = new Map();
  for (const item of daftarKlikWa) {
    if (!item?.produk_id) continue;
    hitungKlikWa.set(item.produk_id, (hitungKlikWa.get(item.produk_id) || 0) + 1);
  }

  const hasil = (daftarProduk ?? []).map((produk) => {
    const kunjungan = hitungKunjungan.get(produk.id) || 0;
    const klikWa = hitungKlikWa.get(produk.id) || 0;
    const totalInteraksi = kunjungan + klikWa;
    const konversiKlik = kunjungan > 0 ? Math.round((klikWa / kunjungan) * 100) : 0;
    const item = {
      ...produk,
      kunjungan,
      klikWa,
      totalInteraksi,
      konversiKlik,
    };
    return {
      ...item,
      analisaDiskon: analisaDiskonProduk(item),
    };
  });

  hasil.sort((a, b) => {
    if (urutan === "paling_sedikit") {
      return a.totalInteraksi - b.totalInteraksi || a.klikWa - b.klikWa || a.kunjungan - b.kunjungan || a.id - b.id;
    }
    if (urutan === "klik_wa") {
      return b.klikWa - a.klikWa || b.kunjungan - a.kunjungan || b.terjual - a.terjual;
    }
    if (urutan === "kunjungan") {
      return b.kunjungan - a.kunjungan || b.klikWa - a.klikWa || b.terjual - a.terjual;
    }
    return b.totalInteraksi - a.totalInteraksi || b.klikWa - a.klikWa || b.kunjungan - a.kunjungan || Number(b.terjual ?? 0) - Number(a.terjual ?? 0);
  });

  return hasil;
}
