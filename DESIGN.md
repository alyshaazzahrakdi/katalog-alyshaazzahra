# Panduan Tampilan

Ikuti panduan ini setiap kali membuat atau mengubah tampilan, supaya semua halaman terlihat konsisten. Sesuaikan identitas dan warna melalui `app/globals.css` serta pengaturan toko di database atau fallback `lib/toko.js`.

## Warna

| Token | Nilai awal | Dipakai untuk |
| --- | --- | --- |
| `latar` | `#ffffff` | Latar halaman dan kartu |
| `permukaan` | `#f1f5f2` | Latar bagian sekunder, footer, kepala tabel |
| `garis` | `#dde5e0` | Garis tepi dan pemisah |
| `teks` | `#1b2420` | Teks utama |
| `teks-lembut` | `#5b6a62` | Teks pendukung: kategori, keterangan |
| `utama` | `#1f6b4f` | Tombol utama, tautan aktif, nama toko |
| `utama-gelap` | `#154d39` | Tombol utama saat disorot |
| `harga` / `harga-latar` | `#7a4e09` / `#fbefd8` | Label harga |
| `bahaya` | `#b42318` | Aksi hapus dan pesan error |

Pakai token sebagai kelas Tailwind, misalnya `bg-utama`, `text-teks-lembut`, `border-garis`. Jangan menulis kode warna langsung pada kelas.

Versi gelap tersedia melalui kelas `dark` pada elemen `<html>`. Token yang berubah secara otomatis adalah `latar`, `permukaan`, `garis`, `teks`, `teks-lembut`, `harga`, dan `harga-latar`. Jangan menyetel warna gelap secara terpisah pada komponen.

## Huruf

- Satu jenis huruf: Plus Jakarta Sans.
- Gunakan bobot `400`, `600`, `700`, atau `800` dari font yang sudah dikonfigurasi di layout.
- Judul halaman: `text-2xl` sampai `text-6xl`, `font-extrabold`, dengan `tracking-tight`.
- Teks biasa: ukuran bawaan, panjang baris maksimal sekitar 70 karakter (`max-w-prose`).
- Gunakan `text-sm` untuk label, keterangan, tabel, dan aksi sekunder.
- Gunakan `text-xs` untuk badge, label kecil, dan metadata.
- Tulisan memakai huruf kecil biasa (sentence case), bukan HURUF BESAR semua.

## Komponen

Gunakan komponen yang sudah ada sebelum membuat yang baru:

| Komponen | Fungsi |
| --- | --- |
| `Tombol` | Tombol dan tautan berbentuk tombol (varian `utama`, `garis`, `bahaya`) |
| `Input` | Kolom isian beserta label, termasuk textarea |
| `KartuProduk` | Kartu di katalog |
| `TabelProduk` | Daftar produk di halaman admin |
| `FormProduk` | Form tambah dan ubah produk |
| `NavAdmin` | Menu di halaman admin |
| `Header` dan `Footer` | Identitas toko, navigasi publik, dan kontak |
| `ThemeToggle` | Toggle mode terang dan gelap |
| `GaleriProduk` | Galeri foto utama dan thumbnail |
| `Keranjang` dan `TombolTambahKeranjang` | Keranjang produk, jumlah, gilingan, dan pemesanan WhatsApp |
| `TombolFavorit`, `TombolBandingkan`, dan `TombolBagikan` | Aksi interaktif pada produk |
| `AsistenProduk` | Kotak tanya jawab AI pada detail produk |
| `TerakhirDilihat` | Daftar produk yang baru dilihat di browser |

Variasi komponen:

- Tombol utama: latar `utama`, teks putih, dan latar `utama-gelap` saat hover.
- Tombol garis: latar `latar`, border `garis`, teks `teks`, lalu berubah ke warna `utama` saat hover atau fokus.
- Tombol bahaya: teks `bahaya`, dipakai untuk hapus dan status gagal.
- Input: tinggi nyaman, border `garis`, latar `latar`, placeholder `teks-lembut`, fokus hijau, dan pesan error `bahaya`.
- Badge dan label promosi: latar `harga-latar`, teks `harga`, berbentuk pill.
- Status tersedia: teks `utama`; status habis atau error: teks `bahaya`.

## Tata letak

- Konten utama dibungkus `<main>` dengan `max-w-5xl`, lebar penuh, dan `px-4`.
- Header, footer, dan navigasi memakai lebar konten yang sama.
- Gunakan `rounded-2xl` untuk panel standar dan `rounded-3xl` untuk kartu produk.
- Gunakan `shadow-sm` untuk kartu dan tabel; gunakan bayangan lebih kuat untuk keranjang, popup, atau elemen mengambang.
- Katalog: 1 kolom pada layar sangat kecil, 2 kolom mulai sekitar 400 px, dan 3 kolom pada desktop.
- Admin: gunakan panel responsif, tabel dengan `overflow-x-auto`, dan susun form menjadi satu kolom lalu dua kolom pada layar lebar.
- Jarak vertikal halaman: gunakan `py-8` atau `py-10` pada admin, `pb-12`/`pb-16` pada katalog, dan `my-6`/`my-10` pada section utama.
- Selalu cek tampilan pada HP sekitar 390 px dan pastikan tabel, formulir, filter, serta keranjang tetap dapat dioperasikan.
- Elemen mengambang keranjang berjarak `bottom-3`/`bottom-4` dari tepi layar.
- Hindari teks tipis, warna tanpa kontras, atau kontrol yang terlalu sempit untuk sentuhan.

## PWA dan tampilan offline

- Aplikasi dapat dipasang seperti aplikasi di layar utama melalui web app manifest.
- Manifest memakai tampilan `standalone`, orientasi portrait, warna tema `utama`, ikon 192 px dan 512 px, serta pintasan favorit dan tentang toko.
- Jaga area UI utama agar tetap aman di layar perangkat, khususnya header, tombol WhatsApp, filter, navigasi admin, dan tombol keranjang mengambang.
- Di mode terpasang, jangan menambahkan navigasi browser palsu. Gunakan header dan tombol aplikasi yang sudah konsisten.
- Jika koneksi terputus, tampilkan halaman offline berbahasa Indonesia dengan pesan singkat, tombol muat ulang, dan tombol kembali ke beranda.
- Pesan offline dan halaman notifikasi PWA harus menggunakan token warna, komponen `Tombol`, dan gaya responsif yang sama seperti halaman lain.
- Jangan menampilkan notifikasi offline sebagai halaman error teknis atau memperlihatkan detail cache, service worker, atau nama file internal.

## Pola halaman

- Halaman beranda memakai section hero hijau dengan sudut membulat, teks putih, lingkaran dekoratif, nama toko, tagline, jam buka, dan aksi WhatsApp.
- Daftar katalog berada di section dengan judul "Temukan favoritmu", filter pencarian/kategori/urutan, pencacah produk, grid kartu, dan navigasi halaman.
- Kartu produk memakai rasio gambar `4/3`, gambar objek fit, kategori di sudut kiri atas, badge di sudut kanan atas, dan aksi di bagian bawah.
- Halaman detail memakai galeri foto, kategori, nama, harga normal/diskon, stok, varian/gilingan, ulasan, produk terkait, keranjang, favorit, bandingkan, bagikan, dan asisten AI.
- Dashboard admin memakai kartu ringkasan, tabel, panel pengaturan toko, banner, kategori, pencarian, paginasi, serta navigasi fitur.
- Pesan validasi dan status ditempatkan dekat field atau sebagai banner `role="alert"`/`role="status"` yang jelas.
- Gunakan animasi kecil dan transisi 300 ms untuk hover kartu; hindari animasi berlebihan.

## Bahasa

- Gunakan bahasa Indonesia yang singkat dan jelas.
- Label tombol menyebut aksinya: "Simpan produk", bukan "Submit".
- Pesan error menjelaskan apa yang salah dan cara memperbaikinya.
- Gunakan istilah konsisten: `Keranjang`, `Favorit`, `Bandingkan`, `Impor CSV`, `Ekspor CSV`, `Kelola kategori`, dan `Log aktivitas`.
- Penulisan mata uang menggunakan format rupiah dari `lib/format.js`, bukan angka mentah di tampilan.
