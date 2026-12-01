import NavAdmin from "@/components/NavAdmin";
import { createServerAuthClient } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export default async function HalamanLogAktivitas() {
  const supabase = await createServerAuthClient();
  const { data, error } = await supabase
    .from("log_aktivitas_admin")
    .select("id,admin_email,aksi,target,detail,created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  let tabelBelumAda = false;
  let pesanError = "";
  if (error) {
    if (error.code === "PGRST205" || error.code === "42P01" || error.message?.includes("log_aktivitas_admin")) {
      tabelBelumAda = true;
    } else {
      pesanError = "Log aktivitas gagal dimuat. Silakan coba lagi.";
    }
  }

  const daftarLog = data ?? [];

  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <div>
        <h1 className="text-2xl font-extrabold">Log aktivitas admin</h1>
        <p className="mt-1 text-sm text-teks-lembut">50 aktivitas terbaru.</p>
      </div>
      {tabelBelumAda ? (
        <p role="alert" className="rounded-xl border border-garis bg-harga-latar px-4 py-3 text-sm text-harga">
          Tabel <code>log_aktivitas_admin</code> belum dibuat di Supabase. Jalankan file{" "}
          <code>docs/migrasi-us44-us46.sql</code> di Supabase SQL Editor agar riwayat aktivitas admin dapat dicatat dan ditampilkan.
        </p>
      ) : null}
      {pesanError ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-bahaya">
          {pesanError}
        </p>
      ) : null}
      <div className="overflow-x-auto rounded-2xl border border-garis bg-latar">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-permukaan text-teks-lembut">
            <tr>
              <th className="px-4 py-3 font-semibold">Waktu</th>
              <th className="px-4 py-3 font-semibold">Admin</th>
              <th className="px-4 py-3 font-semibold">Aksi</th>
              <th className="px-4 py-3 font-semibold">Detail</th>
            </tr>
          </thead>
          <tbody>
            {daftarLog.length ? daftarLog.map((item) => (
              <tr key={item.id} className="border-t border-garis">
                <td className="px-4 py-3 text-teks-lembut">
                  {new Date(item.created_at).toLocaleString("id-ID")}
                </td>
                <td className="px-4 py-3">{item.admin_email}</td>
                <td className="px-4 py-3 font-semibold">{item.aksi}</td>
                <td className="px-4 py-3">{[item.target, item.detail].filter(Boolean).join(" — ") || "-"}</td>
              </tr>
            )) : (
              <tr className="border-t border-garis">
                <td colSpan={4} className="px-4 py-6 text-center text-teks-lembut">
                  Belum ada aktivitas admin yang tercatat.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
