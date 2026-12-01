import NavAdmin from "@/components/NavAdmin";

export default function LoadingAdmin() {
  return (
    <div className="flex flex-col gap-6 py-8">
      <NavAdmin />
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-garis bg-latar p-8" role="status">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-garis border-t-utama" />
        <p className="text-sm font-semibold text-teks-lembut">Memuat halaman admin...</p>
      </div>
    </div>
  );
}
