import NavAdmin from "@/components/NavAdmin";
import Tombol from "@/components/Tombol";
import { imporProdukCSV } from "@/app/admin/actions";

export default async function HalamanImporProduk({ searchParams }) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Impor produk CSV</h1>
          <p className="mt-1 text-sm text-teks-lembut">
            Maksimal 500 baris dan 2 MB. Kolom wajib: nama, harga.
          </p>
        </div>
        <a
          href="/admin/impor/template"
          download="template-impor-produk.csv"
          className="inline-flex items-center justify-center rounded-lg border border-garis bg-latar px-4 py-2.5 text-sm font-semibold text-teks transition-colors hover:border-utama hover:text-utama"
        >
          Unduh template CSV
        </a>
      </div>
      {params?.error ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-bahaya">
          {params.error}
        </p>
      ) : null}
      {params?.success ? (
        <p role="status" className="rounded-xl bg-green-50 px-4 py-3 text-utama">
          ✓ {params.success}
        </p>
      ) : null}
      {params?.detail ? (
        <p role="alert" className="rounded-xl bg-harga-latar px-4 py-3 text-harga">
          Baris yang ditolak: {params.detail}
        </p>
      ) : null}
      <section className="rounded-2xl border border-garis bg-latar p-5">
        <form action={imporProdukCSV} className="flex max-w-xl flex-col gap-4">
          <input
            required
            type="file"
            name="file"
            accept=".csv,text/csv"
            className="rounded-lg border border-garis px-3 py-2.5"
          />
          <p className="text-sm text-teks-lembut">
            Kolom opsional: kategori, gilingan (pisahkan koma), deskripsi, foto_url, status (tersedia/habis), terjual, harga_diskon, badge, aktif (true/false).
          </p>
          <Tombol type="submit" className="self-start">
            Impor CSV
          </Tombol>
        </form>
      </section>
    </div>
  );
}
