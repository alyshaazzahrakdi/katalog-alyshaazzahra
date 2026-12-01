"use client";

import { useEffect } from "react";
import { useTerakhirDilihat } from "@/components/TerakhirDilihatProvider";

export default function CatatProdukDilihat({ produk }) {
  const konteks = useTerakhirDilihat();
  useEffect(() => {
    konteks?.catat(produk);

    if (!produk?.id) return;
    const kunciSesi = `kunjungan-produk-${produk.id}`;
    try {
      if (sessionStorage.getItem(kunciSesi)) return;
      sessionStorage.setItem(kunciSesi, "1");
    } catch {}

    fetch("/api/produk-visit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ produk_id: produk.id }),
      keepalive: true,
    }).catch(() => {});
  // Produk detail tidak berubah selama halaman ini terbuka.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [produk?.id]);
  return null;
}
