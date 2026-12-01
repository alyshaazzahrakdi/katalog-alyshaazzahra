"use client";

import { formatRupiah } from "@/lib/format";
import { daftarGilinganProduk } from "@/lib/gilingan";
import { normalisasiNomorWhatsApp } from "@/lib/toko";
import { useState } from "react";

export default function TombolWhatsApp({ produk, toko }) {
  const daftarGilingan = daftarGilinganProduk(produk);
  const [jumlah, setJumlah] = useState(1);
  const [varianId, setVarianId] = useState("");
  const [gilingan, setGilingan] = useState("");

  if (produk.status === "habis" || produk.stok === 0) {
    return <p className="rounded-lg bg-red-50 px-4 py-3 font-bold text-bahaya">Produk sedang habis.</p>;
  }

  const nomorWhatsApp = normalisasiNomorWhatsApp(toko?.nomorWhatsApp);
  const varian = produk.varian_produk?.find((item) => String(item.id) === varianId);
  const harga = varian?.harga ?? produk.harga_diskon ?? produk.harga;
  const pesan = `Halo, saya ingin memesan ${produk.nama}${varian ? ` (${varian.nama})` : ""}${gilingan ? `, gilingan ${gilingan}` : ""} sebanyak ${jumlah} dengan harga ${formatRupiah(harga)} per item.`;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <label className="flex flex-col gap-1 text-sm font-semibold text-teks-lembut">
        Jumlah
        <select value={jumlah} onChange={(event) => setJumlah(Number(event.target.value))} className="rounded-lg border border-garis bg-latar px-3 py-3 text-teks">
          {Array.from({ length: 10 }, (_, index) => index + 1).map((nilai) => <option key={nilai} value={nilai}>{nilai}</option>)}
        </select>
      </label>
      {produk.varian_produk?.length ? (
        <label className="flex flex-col gap-1 text-sm font-semibold text-teks-lembut">
          Ukuran/varian
          <select value={varianId} onChange={(event) => setVarianId(event.target.value)} className="rounded-lg border border-garis bg-latar px-3 py-3 text-teks">
            <option value="">Pilih varian</option>
            {produk.varian_produk.map((item) => <option key={item.id} value={item.id}>{item.nama} — {formatRupiah(item.harga)}</option>)}
          </select>
        </label>
      ) : null}
      {daftarGilingan.length ? (
        <label className="flex flex-col gap-1 text-sm font-semibold text-teks-lembut">
          Grind / Giling
          <select value={gilingan} onChange={(event) => setGilingan(event.target.value)} className="rounded-lg border border-garis bg-latar px-3 py-3 text-teks">
            <option value="">Pilih gilingan</option>
            {daftarGilingan.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      ) : null}
      {nomorWhatsApp ? (
        <a
          onClick={() => {
            fetch("/api/whatsapp-click", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ produk_id: produk.id }),
              keepalive: true,
            }).catch(() => {});
          }}
          href={`https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesan)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center rounded-lg bg-utama px-5 py-3 font-semibold text-white hover:bg-utama-gelap sm:w-auto"
        >
          Pesan via WhatsApp
        </a>
      ) : (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-bahaya">
          Nomor WhatsApp toko belum diatur.
        </p>
      )}
    </div>
  );
}
