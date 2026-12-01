const CACHE_VERSI = "katalog-umkm-v3";
const CACHE_STATIS = `${CACHE_VERSI}-statis`;
const CACHE_HALAMAN = `${CACHE_VERSI}-halaman`;

const ASET_PRA_CACHE = [
  "/offline",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

function adalahRuteTerlarang(pathname) {
  return /^\/(admin|auth|api)(\/|$)/.test(pathname);
}

function adalahAsetStatis(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/icons/") ||
    pathname.startsWith("/produk/") ||
    pathname === "/manifest.webmanifest"
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_STATIS).then((cache) => cache.addAll(ASET_PRA_CACHE)),
      caches
        .open(CACHE_HALAMAN)
        .then((cache) => cache.add("/"))
        .catch(() => {}),
    ]).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((daftarNama) =>
        Promise.all(
          daftarNama
            .filter((nama) => !nama.startsWith(CACHE_VERSI))
            .map((nama) => caches.delete(nama)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function tanganiNavigasi(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok && !response.redirected) {
      const cache = await caches.open(CACHE_HALAMAN);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    const halamanTersimpan = await caches.match(request);
    if (halamanTersimpan) return halamanTersimpan;

    const halamanOffline = await caches.match("/offline");
    if (halamanOffline) return halamanOffline;

    return new Response("Anda sedang offline. Periksa koneksi internet lalu muat ulang halaman.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function tanganiAsetStatis(event) {
  const { request } = event;
  const cache = await caches.open(CACHE_STATIS);
  const tersimpan = await cache.match(request);

  const pembaruan = fetch(request).then((response) => {
    if (response && response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  });

  if (tersimpan) {
    event.waitUntil(pembaruan.catch(() => {}));
    return tersimpan;
  }

  return pembaruan;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (adalahRuteTerlarang(url.pathname)) return;
  if (url.searchParams.has("_rsc") || request.headers.get("RSC") === "1") return;

  if (request.mode === "navigate") {
    event.respondWith(tanganiNavigasi(request));
    return;
  }

  if (adalahAsetStatis(url.pathname)) {
    event.respondWith(tanganiAsetStatis(event));
  }
});
