"use client";

import Tombol from "@/components/Tombol";

export default function HalamanOffline() {
  return (
    <div className="flex max-w-prose flex-col items-start gap-4 py-16">
      <h1 className="text-2xl font-extrabold text-teks sm:text-3xl">Kamu sedang offline</h1>
      <p className="text-teks-lembut">
        Koneksi internet terputus. Periksa jaringan lalu muat ulang halaman, atau kembali ke beranda yang sudah tersimpan.
      </p>
      <div className="flex flex-wrap gap-3">
        <Tombol type="button" onClick={() => window.location.reload()}>
          Muat ulang halaman
        </Tombol>
        <Tombol href="/" varian="garis">
          Kembali ke beranda
        </Tombol>
      </div>
    </div>
  );
}
