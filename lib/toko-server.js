import { normalisasiNomorWhatsApp, toko } from "@/lib/toko";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { cache } from "react";

export const ambilPengaturanToko = cache(async function ambilPengaturanToko() {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("pengaturan_toko")
    .select("nama,tagline,nomor_whatsapp,alamat,jam_buka")
    .eq("id", 1)
    .maybeSingle();

  const nomorCadangan = normalisasiNomorWhatsApp(toko.nomorWhatsApp);

  if (error) {
    console.error("Pengaturan toko gagal dimuat.");
    return {
      ...toko,
      nomorWhatsApp: nomorCadangan,
    };
  }

  return {
    ...toko,
    nama: data?.nama || toko.nama,
    tagline: data?.tagline || toko.tagline,
    nomorWhatsApp: normalisasiNomorWhatsApp(data?.nomor_whatsapp) || nomorCadangan,
    alamat: data?.alamat || toko.alamat,
    jamBuka: data?.jam_buka || toko.jamBuka,
  };
});
