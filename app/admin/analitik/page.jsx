import Link from "next/link";
import NavAdmin from "@/components/NavAdmin";
import Tombol from "@/components/Tombol";
import { terapkanDiskonProdukAdmin } from "@/app/admin/actions";
import { susunAnalitikProduk } from "@/lib/analitik";
import { formatRupiah } from "@/lib/format";
import { createServerAuthClient } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

const GAYA_PRIORITAS = {
  tinggi: "bg-red-50 text-bahaya border-red-200",
  sedang: "bg-harga-latar text-harga border-garis",
  sudah_diskon: "bg-green-50 text-utama border-green-200",
  pertahankan: "bg-permukaan text-utama border-garis",
  tidak_disarankan: "bg-permukaan text-teks-lembut border-garis",
};

export default async function HalamanAnalitikAdmin({ searchParams }) {
  const params = await searchParams;
  const urutan = ["terbanyak", "paling_sedikit", "klik_wa", "kunjungan"].includes(params?.urutan)
    ? params.urutan
    : "terbanyak";
  const pesanError = typeof params?.error === "string" ? params.error : "";
  const pesanSukses = typeof params?.success === "string" ? params.success : "";

  const supabase = await createServerAuthClient();

  let daftarProduk = [];
  const kolomProduk = "id,nama,harga,harga_diskon,kategori,stok,terjual,status,aktif";
  let { data: produkData, error: produkError } = await supabase
    .from("produk")
    .select(kolomProduk)
    .order("id", { ascending: true });

  if (produkError && (produkError.code === "PGRST204" || produkError.code === "42703" || produkError.message?.includes("terjual"))) {
    ({ data: produkData, error: produkError } = await supabase
      .from("produk")
      .select("id,nama,harga,harga_diskon,kategori,stok,status,aktif")
      .order("id", { ascending: true }));
  }
  if (produkError) throw produkError;
  daftarProduk = produkData ?? [];

  const { data: klikWaData } = await supabase
    .from("klik_whatsapp")
    .select("produk_id")
    .limit(5000);

  let kunjunganData = [];
  let tabelKunjunganBelumAda = false;
  const { data: hasilKunjungan, error: kunjunganError } = await supabase
    .from("kunjungan_produk")
    .select("produk_id")
    .limit(5000);

  if (kunjunganError) {
    if (kunjunganError.code === "PGRST205" || kunjunganError.code === "42P01" || kunjunganError.message?.includes("kunjungan_produk")) {
      tabelKunjunganBelumAda = true;
    }
  } else {
    kunjunganData = hasilKunjungan ?? [];
  }

  const analitik = susunAnalitikProduk(daftarProduk, kunjunganData, klikWaData ?? [], urutan);
  const urutTerbanyak = susunAnalitikProduk(daftarProduk, kunjunganData, klikWaData ?? [], "terbanyak");
  const palingRamai = urutTerbanyak[0] ?? null;
  const palingSepi = urutTerbanyak.length ? urutTerbanyak[urutTerbanyak.length - 1] : null;
  const maksInteraksi = Math.max(1, ...analitik.map((item) => item.totalInteraksi));
  const totalKunjungan = analitik.reduce((sum, item) => sum + item.kunjungan, 0);
  const totalKlikWa = analitik.reduce((sum, item) => sum + item.klikWa, 0);
  const saranDiskonAktif = analitik.filter((item) => ["tinggi", "sedang"].includes(item.analisaDiskon.prioritas));

  const urutanPrioritas = { tinggi: 0, sedang: 1, sudah_diskon: 2, pertahankan: 3, tidak_disarankan: 4 };
  const daftarAnalisaDiskon = [...analitik].sort(
    (a, b) => urutanPrioritas[a.analisaDiskon.prioritas] - urutanPrioritas[b.analisaDiskon.prioritas]
      || a.totalInteraksi - b.totalInteraksi,
  );

  const tabUrutan = [
    { nilai: "terbanyak", label: "Terbanyak → Paling sedikit" },
    { nilai: "paling_sedikit", label: "Paling sedikit → Terbanyak" },
    { nilai: "klik_wa", label: "Klik WhatsApp terbanyak" },
    { nilai: "kunjungan", label: "Kunjungan terbanyak" },
  ];

  return (
    <div className="flex flex-col gap-6 py-8 sm:gap-8 sm:py-10">
      <NavAdmin />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-utama">Analitik toko</p>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Analitik kunjungan, klik, & analisa diskon
          </h1>
          <p className="mt-1 max-w-prose text-sm text-teks-lembut">
            Urutan produk dari yang paling banyak hingga paling sedikit diklik atau dikunjungi, serta rekomendasi pemberian diskon berdasarkan minat dan penjualan.
          </p>
        </div>
        <Tombol href="/admin" varian="garis">
          ← Kembali ke dashboard
        </Tombol>
      </div>

      {tabelKunjunganBelumAda ? (
        <p role="alert" className="rounded-xl border border-garis bg-harga-latar px-4 py-3 text-sm text-harga">
          Tabel <code>kunjungan_produk</code> belum dibuat di Supabase. Jalankan file{" "}
          <code>docs/migrasi-analitik-kunjungan.sql</code> di Supabase SQL Editor agar kunjungan halaman produk ikut tercatat. Data klik WhatsApp tetap ditampilkan.
        </p>
      ) : null}

      {pesanError ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-bahaya">
          {pesanError}
        </p>
      ) : null}
      {pesanSukses ? (
        <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-utama">
          ✓ {pesanSukses}
        </p>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-garis bg-latar p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-teks-lembut">Total kunjungan produk</p>
          <p className="mt-2 text-2xl font-extrabold text-teks">{totalKunjungan}</p>
        </div>
        <div className="rounded-2xl border border-garis bg-latar p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-teks-lembut">Total klik WhatsApp</p>
          <p className="mt-2 text-2xl font-extrabold text-utama">{totalKlikWa}</p>
        </div>
        <div className="rounded-2xl border border-garis bg-latar p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-teks-lembut">Paling banyak diminati</p>
          <p className="mt-2 truncate text-base font-extrabold text-teks">
            {palingRamai ? palingRamai.nama : "-"}
          </p>
          <p className="mt-0.5 text-xs text-teks-lembut">
            {palingRamai ? `${palingRamai.kunjungan} kunjungan · ${palingRamai.klikWa} klik WA` : "Belum ada data"}
          </p>
        </div>
        <div className="rounded-2xl border border-garis bg-latar p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-teks-lembut">Paling sedikit / disarankan promo</p>
          <p className="mt-2 truncate text-base font-extrabold text-teks">
            {palingSepi ? palingSepi.nama : "-"}
          </p>
          <p className="mt-0.5 text-xs text-harga">
            {saranDiskonAktif.length} produk cocok diberi diskon
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-garis bg-latar shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-garis bg-permukaan/60 px-5 py-4">
          <div>
            <h2 className="text-lg font-extrabold">Peringkat klik & kunjungan produk</h2>
            <p className="text-xs text-teks-lembut">
              Menampilkan semua produk ({analitik.length}) dari yang paling sering sampai paling jarang diklik atau dikunjungi.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {tabUrutan.map((tab) => (
              <Link
                key={tab.nilai}
                href={`/admin/analitik?urutan=${tab.nilai}`}
                className={`rounded-lg border px-3 py-1.5 font-semibold transition-colors ${
                  urutan === tab.nilai
                    ? "border-utama bg-utama text-white"
                    : "border-garis bg-latar text-teks hover:border-utama hover:text-utama"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
        {analitik.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="bg-permukaan text-teks-lembut">
                <tr>
                  <th className="w-12 px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Produk</th>
                  <th className="px-4 py-3 font-semibold">Kunjungan</th>
                  <th className="px-4 py-3 font-semibold">Klik WA</th>
                  <th className="px-4 py-3 font-semibold">Total interaksi</th>
                  <th className="px-4 py-3 font-semibold">Terjual</th>
                  <th className="px-4 py-3 font-semibold">Stok</th>
                </tr>
              </thead>
              <tbody>
                {analitik.map((item, indeks) => {
                  const persentaseBar = Math.round((item.totalInteraksi / maksInteraksi) * 100);
                  return (
                    <tr key={item.id} className="border-t border-garis hover:bg-permukaan/40">
                      <td className="px-4 py-3 font-bold text-teks-lembut">{indeks + 1}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link href={`/admin/produk/${item.id}/ubah`} className="font-bold hover:text-utama">
                              {item.nama}
                            </Link>
                            {item.aktif === false ? (
                              <span className="rounded-full bg-permukaan px-2 py-0.5 text-[11px] text-teks-lembut">Nonaktif</span>
                            ) : null}
                          </div>
                          <div className="h-1.5 w-44 overflow-hidden rounded-full bg-permukaan">
                            <div
                              className="h-full rounded-full bg-utama"
                              style={{ width: `${item.totalInteraksi > 0 ? Math.max(8, persentaseBar) : 0}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold">{item.kunjungan}x</td>
                      <td className="px-4 py-3 font-semibold text-utama">
                        {item.klikWa}x
                        {item.kunjungan > 0 ? (
                          <span className="ml-1 text-xs font-normal text-teks-lembut">({item.konversiKlik}%)</span>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 font-bold">{item.totalInteraksi}</td>
                      <td className="px-4 py-3">{Number(item.terjual ?? 0)}</td>
                      <td className={`px-4 py-3 font-semibold ${item.stok > 0 ? "text-utama" : "text-bahaya"}`}>
                        {item.stok > 0 ? `${item.stok}` : "Habis"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-6 text-sm text-teks-lembut">Belum ada produk untuk dianalisa.</p>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-garis bg-latar shadow-sm">
        <div className="border-b border-garis bg-permukaan/60 px-5 py-4">
          <h2 className="text-lg font-extrabold">Analisa pemberian diskon</h2>
          <p className="mt-0.5 text-xs text-teks-lembut">
            Rekomendasi potongan harga berdasarkan perbandingan kunjungan, klik WhatsApp, penjualan, dan sisa stok. Anda bisa langsung menerapkan atau menghapus harga diskon di sini.
          </p>
        </div>
        {daftarAnalisaDiskon.length ? (
          <div className="divide-y divide-garis">
            {daftarAnalisaDiskon.map((item) => {
              const { analisaDiskon } = item;
              const gayaBadge = GAYA_PRIORITAS[analisaDiskon.prioritas] || GAYA_PRIORITAS.pertahankan;
              const punyaDiskonAktif = Number(item.harga_diskon ?? 0) > 0 && Number(item.harga_diskon) < item.harga;
              return (
                <article key={item.id} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-extrabold">{item.nama}</h3>
                      <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${gayaBadge}`}>
                        {analisaDiskon.label}
                      </span>
                    </div>
                    <p className="text-sm text-teks-lembut">{analisaDiskon.alasan}</p>
                    <p className="text-xs text-teks-lembut">
                      Harga normal: <strong className="text-teks">{formatRupiah(item.harga)}</strong>
                      {punyaDiskonAktif ? (
                        <> · Harga diskon saat ini: <strong className="text-harga">{formatRupiah(item.harga_diskon)}</strong></>
                      ) : null}
                      {analisaDiskon.hargaSaran && !punyaDiskonAktif ? (
                        <> · Saran harga promo: <strong className="text-utama">{formatRupiah(analisaDiskon.hargaSaran)} (-{analisaDiskon.persenSaran}%)</strong></>
                      ) : null}
                      {" · "}Kunjungan {item.kunjungan} · Klik WA {item.klikWa} · Terjual {Number(item.terjual ?? 0)} · Stok {item.stok ?? 0}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <form action={terapkanDiskonProdukAdmin.bind(null, item.id)} className="flex flex-wrap items-center gap-2">
                      <input
                        type="number"
                        name="harga_diskon"
                        min="1"
                        max={Math.max(1, item.harga - 1)}
                        defaultValue={punyaDiskonAktif ? item.harga_diskon : (analisaDiskon.hargaSaran ?? "")}
                        placeholder="Harga diskon"
                        aria-label={`Harga diskon ${item.nama}`}
                        className="w-32 rounded-lg border border-garis bg-latar px-3 py-2 text-sm text-teks"
                      />
                      <Tombol type="submit" varian="utama">
                        Terapkan diskon
                      </Tombol>
                    </form>
                    {punyaDiskonAktif ? (
                      <form action={terapkanDiskonProdukAdmin.bind(null, item.id)}>
                        <input type="hidden" name="hapus_diskon" value="true" />
                        <Tombol type="submit" varian="bahaya">
                          Hapus diskon
                        </Tombol>
                      </form>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="p-6 text-sm text-teks-lembut">Belum ada data produk.</p>
        )}
      </section>
    </div>
  );
}
