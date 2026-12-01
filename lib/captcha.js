import crypto from "node:crypto";

const PANJANG_CAPTCHA = 5;
const MASA_BERLAKU_CAPTCHA_MS = 5 * 60 * 1000;

function ambilKunciCaptcha() {
  if (process.env.CAPTCHA_SECRET) return process.env.CAPTCHA_SECRET;
  if (process.env.SUPABASE_SECRET_KEY) return process.env.SUPABASE_SECRET_KEY;
  if (!globalThis.__captchaFallbackSecret) {
    globalThis.__captchaFallbackSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalThis.__captchaFallbackSecret;
}

function ambilPenyimpananNonce() {
  if (!globalThis.__captchaUsedNonces) {
    globalThis.__captchaUsedNonces = new Map();
  }
  return globalThis.__captchaUsedNonces;
}

function bersihkanNonceKedaluwarsa(store, sekarang) {
  for (const [nonce, exp] of store.entries()) {
    if (exp <= sekarang) {
      store.delete(nonce);
    }
  }
}

function buatTandaTangan(nonce, exp, kode) {
  return crypto
    .createHmac("sha256", ambilKunciCaptcha())
    .update(`${nonce}:${exp}:${kode}`)
    .digest("hex");
}

function buatSvgCaptcha(kode) {
  const lebar = 192;
  const tinggi = 56;
  const warnaAngka = ["#123f30", "#1f6b4f", "#154d39", "#1b2420"];

  const garisPengganggu = Array.from({ length: 4 }, () => {
    const x1 = crypto.randomInt(0, 45);
    const y1 = crypto.randomInt(6, tinggi - 6);
    const x2 = crypto.randomInt(lebar - 45, lebar);
    const y2 = crypto.randomInt(6, tinggi - 6);
    const cx = crypto.randomInt(50, lebar - 50);
    const cy = crypto.randomInt(4, tinggi - 4);
    return `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#9ab5a7" stroke-width="1.3" opacity="0.7" />`;
  }).join("");

  const titikPengganggu = Array.from({ length: 18 }, () => {
    const cx = crypto.randomInt(8, lebar - 8);
    const cy = crypto.randomInt(6, tinggi - 6);
    const r = crypto.randomInt(1, 3);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#85a695" opacity="0.55" />`;
  }).join("");

  const karakter = kode
    .split("")
    .map((angka, indeks) => {
      const x = 24 + indeks * 33 + crypto.randomInt(-3, 4);
      const y = 37 + crypto.randomInt(-4, 5);
      const rotasi = crypto.randomInt(-14, 15);
      const warna = warnaAngka[crypto.randomInt(0, warnaAngka.length)];
      return `<text x="${x}" y="${y}" fill="${warna}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="28" font-weight="800" transform="rotate(${rotasi} ${x} ${y})">${angka}</text>`;
    })
    .join("");

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${lebar}" height="${tinggi}" viewBox="0 0 ${lebar} ${tinggi}" role="img" aria-label="Captcha angka">`,
    `<rect width="${lebar}" height="${tinggi}" rx="8" fill="#f1f5f2" />`,
    garisPengganggu,
    titikPengganggu,
    karakter,
    "</svg>",
  ].join("");

  return `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;
}

/**
 * Membuat tantangan captcha 5 digit angka beserta token HMAC yang ditandatangani server.
 */
export function buatCaptchaAngka() {
  const kode = Array.from({ length: PANJANG_CAPTCHA }, () => String(crypto.randomInt(0, 10))).join("");
  const nonce = crypto.randomBytes(12).toString("hex");
  const exp = Date.now() + MASA_BERLAKU_CAPTCHA_MS;
  const tandaTangan = buatTandaTangan(nonce, exp, kode);

  return {
    token: `${nonce}.${exp}.${tandaTangan}`,
    imageUrl: buatSvgCaptcha(kode),
  };
}

/**
 * Memverifikasi jawaban captcha angka di server berdasarkan token HMAC, masa berlaku, dan nonce.
 */
export function verifikasiCaptchaAngka(token, jawaban) {
  const jawabanBersih = String(jawaban ?? "").trim();
  if (!/^\d{5}$/.test(jawabanBersih)) {
    return {
      ok: false,
      hitungPercobaan: true,
      error: "Kode captcha harus berupa 5 angka.",
    };
  }

  const bagian = String(token ?? "").split(".");
  if (bagian.length !== 3) {
    return {
      ok: false,
      hitungPercobaan: true,
      error: "Kode captcha tidak valid. Silakan muat ulang halaman.",
    };
  }

  const [nonce, expTeks, tandaTangan] = bagian;
  const exp = Number(expTeks);
  if (!/^[a-f0-9]{24}$/.test(nonce) || !Number.isInteger(exp) || !/^[a-f0-9]{64}$/.test(tandaTangan)) {
    return {
      ok: false,
      hitungPercobaan: true,
      error: "Kode captcha tidak valid. Silakan muat ulang halaman.",
    };
  }

  const sekarang = Date.now();
  if (sekarang > exp) {
    return {
      ok: false,
      hitungPercobaan: false,
      error: "Kode captcha sudah kedaluwarsa. Silakan masukkan angka yang baru.",
    };
  }

  const store = ambilPenyimpananNonce();
  bersihkanNonceKedaluwarsa(store, sekarang);
  if (store.has(nonce)) {
    return {
      ok: false,
      hitungPercobaan: false,
      error: "Kode captcha sudah pernah digunakan. Silakan masukkan angka yang baru.",
    };
  }

  const diharapkan = buatTandaTangan(nonce, exp, jawabanBersih);
  const cocok = crypto.timingSafeEqual(
    Buffer.from(tandaTangan, "hex"),
    Buffer.from(diharapkan, "hex"),
  );

  if (!cocok) {
    return {
      ok: false,
      hitungPercobaan: true,
      error: "Kode captcha tidak sesuai. Periksa angka yang tampil lalu coba lagi.",
    };
  }

  store.set(nonce, exp);
  return { ok: true };
}
