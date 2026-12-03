# Katalog UMKM + Order WhatsApp

Aplikasi katalog produk UMKM dengan Next.js 16, Supabase, Tailwind CSS 4, dan hosting Vercel. Pengunjung dapat mencari produk, melihat detail dan varian, menyimpan favorit, membandingkan produk, mengelola keranjang, serta memesan melalui WhatsApp. Pemilik toko memiliki area admin untuk mengelola katalog dan operasional toko.

Versi repository ini telah menyelesaikan US-01 sampai US-50.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fandixurniawan%2Fkatalog-umkm&project-name=katalog-umkm&repository-name=katalog-umkm)

## Fitur utama

- Katalog publik dari database dengan pencarian, kategori, pengurutan, paginasi, banner promo, dan filter produk aktif.
- Detail produk dengan galeri foto, harga diskon, badge, status stok, gilingan, varian, ulasan, rating, dan produk terkait.
- Pesan satu produk atau seluruh keranjang melalui WhatsApp.
- Favorit, produk terakhir dilihat, perbandingan dua produk, dan tautan berbagi.
- Halaman khusus kategori, tentang dan kontak toko, mode gelap, PWA, loading, 404, sitemap, dan robots.
- Dashboard admin, login aman, ganti password, kelola produk, kategori, banner, stok, diskon, urutan tampil, dan pengaturan toko.
- Upload foto, ekspor CSV, impor CSV, log aktivitas, kelola akun admin, analitik, dan asisten AI.

## Stack

- Next.js 16 App Router
- JavaScript, bukan TypeScript
- React 19
- Tailwind CSS 4
- Supabase Auth, Database, Storage, dan SSR
- Gemini API untuk deskripsi dan asisten produk
- Vercel

## Persiapan database

1. Buat proyek baru di Supabase.
2. Buka **SQL Editor**.
3. Untuk instalasi baru, jalankan seluruh isi `docs/schema.sql`.
4. Jalankan migrasi tambahan berikut satu kali, sesuai urutan, jika fitur tersebut belum ada di database lama:

```text
docs/migrasi-us18-us20.sql
docs/migrasi-stok.sql
docs/migrasi-pulihkan-foto.sql
docs/migrasi-terjual.sql
docs/migrasi-gilingan.sql
docs/migrasi-us38-us42.sql
docs/migrasi-us43.sql
docs/migrasi-us44-us46.sql
docs/migrasi-us47-us49.sql
docs/migrasi-analitik-kunjungan.sql
docs/migrasi-optimasi-performa.sql
```

Migrasi dibuat aman dijalankan ulang dengan pengecekan atau `if exists`/`if not exists`.

Untuk fitur foto, buat Storage bucket bernama `produk` dan jadikan publik. Server Action membatasi upload ke gambar JPG, PNG, GIF, WEBP, BMP, TIFF, atau AVIF dengan ukuran maksimal 5 MB.

## Konfigurasi environment

Salin `.env.example` menjadi `.env.local`, lalu isi:

```text
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
GEMINI_API_KEY=
```

Semua environment variable digunakan oleh server dan tidak boleh memakai awalan `NEXT_PUBLIC_`.

- `SUPABASE_URL`: URL proyek Supabase.
- `SUPABASE_PUBLISHABLE_KEY`: publishable atau anon key lama untuk login dan sesi admin.
- `SUPABASE_SECRET_KEY`: service role atau secret key untuk pembacaan server publik.
- `GEMINI_API_KEY`: API key Gemini untuk US-14 dan US-50.

Atur empat variabel yang sama sebagai Environment Variables di Vercel untuk produksi.

## Akun admin

1. Buat akun admin melalui Supabase Auth sesuai panduan workshop atau halaman kelola akun.
2. Matikan pendaftaran akun baru di **Authentication > Providers**.
3. Buka `/admin/login` dan login menggunakan akun admin.
4. Ganti password bawaan melalui `/admin/password`.
5. Kelola akun lain melalui `/admin/akun`.

Pendaftaran admin publik tidak tersedia. Semua halaman dan aksi perubahan data di bawah `/admin` dilindungi login serta pemeriksaan di server.

## Jalankan lokal

Persyaratan:

- Node.js 20.9 atau lebih baru
- npm

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Untuk memeriksa build produksi:

```bash
npm run build
npm run start
```

## Menyesuaikan aplikasi

- Identitas toko: ubah pengaturan melalui `/admin`, atau gunakan fallback `lib/toko.js`.
- Warna: ubah token `@theme` di `app/globals.css`.
- Tampilan: ikuti aturan di `DESIGN.md`.
- Produk: kelola melalui admin atau Supabase Table Editor.
- Fitur dan kriteria: lihat `docs/user-stories.md`.
- Arsitektur dan akses Supabase: lihat `docs/rancangan-teknis.md`.

## Isi repository

| File atau folder | Isi |
| --- | --- |
| `app/` | Halaman publik, admin, dan Route Handler |
| `components/` | Komponen tampilan dan interaksi |
| `lib/` | Supabase, identitas toko, format, kategori, foto, dan utilitas |
| `docs/` | PRD, user story, skema, migrasi, rancangan teknis, dan checklist |
| `AGENTS.md` | Aturan implementasi untuk AI agent |
| `DESIGN.md` | Sistem warna, tipografi, komponen, dan tata letak |
| `PROMPTS.md` | Jurnal prompt dan hasil implementasi |
| `proxy.js` | Proteksi seluruh rute `/admin` |

## Keamanan

- Browser tidak mengakses Supabase secara langsung.
- Pembacaan publik dilakukan di server dengan `SUPABASE_SECRET_KEY`.
- Login dan perubahan data memakai sesi admin dari cookie Supabase.
- Semua Server Action perubahan data memeriksa sesi admin.
- RLS Supabase tetap aktif.
- Kunci rahasia, password, dan email tidak boleh ditulis dalam kode.
- Jangan mematikan RLS atau mengubah aturan schema tanpa permintaan.
- Jalankan `docs/checklist-keamanan.md` dan `docs/checklist-pengujian.md` sebelum rilis.

## Sebelum mengumpulkan

1. Jalankan seluruh checklist pengujian dan keamanan.
2. Uji katalog, detail, WhatsApp, login, CRUD produk, impor/ekspor CSV, dan fitur bonus di Vercel serta HP.
3. Pastikan `.env.local` tidak ikut tersimpan atau ter-push.
4. Lengkapi identitas aplikasi di bagian bawah.
5. Jangan menyertakan commit atau perubahan Git secara otomatis; commit dan push dilakukan manual.

## Tentang aplikasi ini

- **Nama usaha:**
- **Pembuat:**
- **Link aplikasi:**
- **Fitur bonus yang dikerjakan:** US-07 sampai US-50
