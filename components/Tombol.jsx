"use client";

import Link from "next/link";
import { useFormStatus } from "react-dom";

const gaya = {
  utama: "bg-utama text-white hover:bg-utama-gelap",
  garis: "border border-garis bg-latar text-teks hover:border-utama hover:text-utama",
  bahaya: "border border-garis bg-latar text-bahaya hover:border-bahaya",
};

export default function Tombol({ href, varian = "utama", className = "", children, ...props }) {
  const { pending } = useFormStatus();
  const sedangProses = !href && props.type !== "button" && pending;
  const kelas = `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-wait disabled:opacity-70 ${gaya[varian]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={kelas}>
        {children}
      </Link>
    );
  }

  return (
    <button className={kelas} {...props} disabled={Boolean(props.disabled || sedangProses)}>
      {sedangProses ? (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
      ) : null}
      {children}
    </button>
  );
}
