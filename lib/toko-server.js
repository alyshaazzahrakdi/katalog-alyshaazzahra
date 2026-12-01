import { unstable_cache } from "next/cache";
import { cache } from "react";
import { normalisasiNomorWhatsApp, toko } from "@/lib/toko";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const ambilPengaturanTokoTercache = unstable_cache(
  async () => {
    const nomorCadangan = normalisasiNomorWhatsApp(toko.nomorWhatsApp);
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from("pengaturan_toko")
      .select("nama,tagline,nomor_whatsapp,alamat,jam_buka")
      .eq("id", 1)
      .maybeSingle();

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
  },
  ["pengaturan-toko"],
  { revalidate: 300, tags: ["pengaturan-toko"] },
);

export const ambilPengaturanToko = cache(async function ambilPengaturanToko() {
  return ambilPengaturanTokoTercache();
});
