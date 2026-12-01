"use client";

import { useEffect } from "react";

/**
 * Mendaftarkan service worker pada mode produksi dan membersihkan cache dev agar chunk HMR tidak kedaluwarsa.
 */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
        .catch(() => {});

      if ("caches" in window) {
        caches
          .keys()
          .then((names) =>
            Promise.all(names.filter((name) => name.startsWith("katalog-umkm-")).map((name) => caches.delete(name))),
          )
          .catch(() => {});
      }
      return;
    }

    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
  }, []);

  return null;
}
