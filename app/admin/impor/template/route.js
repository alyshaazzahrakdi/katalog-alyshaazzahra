import { NextResponse } from "next/server";
import { createServerAuthClient } from "@/lib/supabase/auth";

function csvNilai(nilai) {
  return `"${String(nilai ?? "").replaceAll('"', '""')}"`;
}

export async function GET() {
  const supabase = await createServerAuthClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    return NextResponse.json({ error: "Sesi admin sudah berakhir." }, { status: 401 });
  }

  const header = [
    "nama",
    "harga",
    "kategori",
    "gilingan",
    "deskripsi",
    "foto_url",
    "status",
    "terjual",
    "harga_diskon",
    "badge",
    "aktif",
  ];

  const contoh = [
    [
      "Kopi Arabika Gayo 250 g",
      65000,
      "Kopi",
      "Bean / Biji, Fine / Halus, Medium / Sedang, Coarse / Kasar",
      "Biji kopi pilihan dengan aroma khas dataran tinggi Gayo.",
      "/produk/kopi.svg",
      "tersedia",
      12,
      55000,
      "Terlaris",
      "true",
    ],
    [
      "Keripik Pisang Renyah 200 g",
      25000,
      "Camilan",
      "",
      "Keripik pisang renyah tanpa pengawet, cocok untuk camilan harian.",
      "/produk/keripik.svg",
      "tersedia",
      0,
      "",
      "Baru",
      "true",
    ],
  ];

  const isiCsv = [
    header.join(","),
    ...contoh.map((baris) => baris.map((nilai) => csvNilai(nilai)).join(",")),
  ].join("\r\n");

  return new NextResponse(`\uFEFF${isiCsv}`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="template-impor-produk.csv"',
      "cache-control": "no-store",
    },
  });
}
