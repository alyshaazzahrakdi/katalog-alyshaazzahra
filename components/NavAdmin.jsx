"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logoutAdmin } from "@/app/admin/actions";

const MENU_ADMIN = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/analitik", label: "Analitik & Diskon" },
  { href: "/admin/password", label: "Ganti password" },
  { href: "/admin/ulasan", label: "Moderasi ulasan" },
  { href: "/admin/akun", label: "Akun admin" },
  { href: "/admin/log-aktivitas", label: "Log aktivitas" },
  { href: "/admin/impor", label: "Impor CSV" },
  { href: "/admin/kategori", label: "Kategori" },
];

export default function NavAdmin() {
  const pathname = usePathname();
  const [tujuanAktif, setTujuanAktif] = useState(null);

  useEffect(() => {
    setTujuanAktif(null);
  }, [pathname]);

  function cekAktif(href) {
    if (tujuanAktif) return tujuanAktif === href;
    if (href === "/admin") {
      return pathname === "/admin" || pathname.startsWith("/admin/produk");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav className="flex flex-wrap items-center gap-2 rounded-2xl border border-garis bg-latar p-2 text-sm shadow-sm">
      {MENU_ADMIN.map((item) => {
        const aktif = cekAktif(item.href);
        const sedangMuat = tujuanAktif === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            onClick={() => {
              if (pathname !== item.href) setTujuanAktif(item.href);
            }}
            className={`rounded-xl px-4 py-2.5 transition-colors ${
              aktif
                ? "bg-utama font-bold text-white"
                : "font-semibold text-teks-lembut hover:bg-permukaan hover:text-utama"
            }`}
          >
            {sedangMuat ? `${item.label}...` : item.label}
          </Link>
        );
      })}
      <form action={logoutAdmin} className="ml-auto">
        <button type="submit" className="rounded-xl px-4 py-2.5 font-semibold text-teks-lembut hover:bg-red-50 hover:text-bahaya">
          Keluar
        </button>
      </form>
    </nav>
  );
}
