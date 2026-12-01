"use client";

import { useEffect, useState } from "react";
import Input from "@/components/Input";
import Tombol from "@/components/Tombol";

/**
 * Menampilkan gambar captcha angka, tombol muat ulang, dan kolom input verifikasi.
 */
export default function CaptchaAngka({ initialToken, initialImageUrl }) {
  const [token, setToken] = useState(initialToken);
  const [imageUrl, setImageUrl] = useState(initialImageUrl);
  const [jawaban, setJawaban] = useState("");
  const [sedangMemuat, setSedangMemuat] = useState(false);
  const [errorMuat, setErrorMuat] = useState("");

  useEffect(() => {
    setToken(initialToken);
    setImageUrl(initialImageUrl);
    setJawaban("");
    setErrorMuat("");
  }, [initialToken, initialImageUrl]);

  async function muatUlangCaptcha() {
    setSedangMemuat(true);
    setErrorMuat("");
    try {
      const response = await fetch("/api/captcha", { cache: "no-store" });
      if (!response.ok) throw new Error("Gagal memuat captcha");
      const data = await response.json();
      setToken(data.token);
      setImageUrl(data.imageUrl);
      setJawaban("");
    } catch {
      setErrorMuat("Captcha gagal dimuat ulang. Silakan coba lagi.");
    } finally {
      setSedangMemuat(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <input type="hidden" name="captcha_token" value={token} />
      <div className="flex flex-wrap items-center gap-3">
        <img
          src={imageUrl}
          alt="Gambar angka verifikasi"
          width={192}
          height={56}
          className="h-14 w-48 select-none rounded-lg border border-garis bg-permukaan object-contain"
        />
        <Tombol
          type="button"
          varian="garis"
          onClick={muatUlangCaptcha}
          disabled={sedangMemuat}
        >
          {sedangMemuat ? "Memuat..." : "Ganti angka"}
        </Tombol>
      </div>
      {errorMuat ? (
        <p role="alert" className="text-sm text-bahaya">
          {errorMuat}
        </p>
      ) : null}
      <Input
        label="Kode captcha"
        name="captcha"
        type="text"
        inputMode="numeric"
        pattern="[0-9]{5}"
        maxLength={5}
        autoComplete="off"
        placeholder="Masukkan 5 angka di atas"
        value={jawaban}
        onChange={(event) => setJawaban(event.target.value.replace(/\D/g, "").slice(0, 5))}
        required
      />
    </div>
  );
}
