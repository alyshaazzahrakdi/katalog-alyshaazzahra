# Jurnal Prompt

Catatan ini merekam prompt penting selama pembangunan aplikasi. Versi jurnal ini diperbarui sesuai status implementasi aplikasi terbaru: 50 dari 50 user story selesai. Bagian **[SENDIRI]** menunjukkan prompt yang ditulis langsung oleh pengguna atau pengembang.

## US-01 Katalog dari database

**Prompt:** Kerjakan US-01. Tampilkan semua produk aktif di `/` dari Supabase, bukan dari data contoh.

**Hasil:** Halaman katalog mengambil data dari server, menampilkan foto, kategori, nama, dan harga rupiah, serta pesan "Belum ada produk" saat kosong.

**Perbaikan:** Menyembunyikan produk nonaktif dan menambahkan perbaikan fallback saat kolom migrasi belum tersedia.

## US-02 Detail produk

**Prompt:** Kerjakan US-02. Buat halaman `/produk/[id]` yang mengambil detail produk dari database.

**Hasil:** Halaman detail menampilkan foto, kategori, nama, harga, deskripsi, dan status tidak ditemukan untuk produk yang tidak ada.

**Perbaikan:** Dukungan satu atau beberapa foto serta informasi stok, diskon, dan varian.

## US-03 Pesan via WhatsApp

**Prompt:** Kerjakan US-03. Buat tombol "Pesan via WhatsApp" dengan pesan otomatis berisi produk.

**Hasil:** Tombol membuka WhatsApp dengan nomor toko dan pesan terisi nama serta harga produk.

**Perbaikan:** Nomor dan identitas toko diambil dari pengaturan database dengan cadangan `lib/toko.js`; mendukung keranjang.

## US-04 Login admin

**Prompt:** Kerjakan US-04. Tambahkan login Supabase Auth untuk admin.

**Hasil:** Login diproses di server, berhasil diarahkan ke `/admin`, dan kegagalan menampilkan pesan jelas.

**Perbaikan:** Tombol keluar mengakhiri sesi dan mengarahkan ke halaman login.

## US-05 Ganti password

**Prompt:** Kerjakan US-05. Buat halaman `/admin/password` untuk mengganti password akun yang sedang login.

**Hasil:** Password baru harus minimal 8 karakter, sama dengan konfirmasi, dan menampilkan status berhasil atau gagal.

**Perbaikan:** Alur pemulihan password melalui tautan email dan CAPTCHA angka ditambahkan.

## US-06 Proteksi halaman admin

**Prompt:** Kerjakan US-06. Lindungi seluruh halaman `/admin` dan aksi perubahan data.

**Hasil:** Pengguna yang belum login dialihkan ke `/admin/login`; Server Action memeriksa sesi sebelum mengubah data.

**Perbaikan:** Proteksi diterapkan melalui `proxy.js` dan pemeriksaan login berulang pada aksi sensitif.

## US-07 Daftar produk admin

**Prompt:** Kerjakan US-07. Ambil daftar produk admin dari Supabase.

**Hasil:** `/admin` menampilkan produk dari database beserta dashboard ringkasan.

**Perbaikan:** Ditambah pencarian, paginasi, ukuran halaman, dan urutan produk.

## US-08 Tambah produk

**Prompt:** Kerjakan US-08. Buat form dan Server Action untuk menambah produk.

**Hasil:** Produk baru tersimpan ke database dan admin diarahkan kembali ke daftar produk.

**Perbaikan:** Validasi server, kategori, gilingan, status, stok, foto, varian, dan pencatatan log.

## US-09 Ubah produk

**Prompt:** Kerjakan US-09. Buat halaman ubah produk yang terisi data lama.

**Hasil:** Perubahan data tersimpan dan kembali ke daftar admin.

**Perbaikan:** Validasi kategori, varian, galeri foto, gilingan, dan harga diskon.

## US-10 Hapus produk

**Prompt:** Kerjakan US-10. Tambahkan tombol hapus produk beserta konfirmasi.

**Hasil:** Produk terhapus setelah konfirmasi dan aksi hanya tersedia bagi admin login.

**Perbaikan:** Mendukung hapus satu atau beberapa produk dan mencatat aktivitas.

## US-11 Filter dan pencarian

**Prompt:** Kerjakan US-11. Tambahkan pencarian nama dan filter kategori.

**Hasil:** Katalog memfilter nama dan kategori melalui query Supabase.

**Perbaikan:** Filter dipertahankan saat paginasi dan pengurutan.

## US-12 Jumlah dan varian pesanan

**Prompt:** Kerjakan US-12. Tambahkan pilihan jumlah atau varian pada pesan WhatsApp.

**Hasil:** Jumlah, varian, dan harga dipindahkan ke pesan WhatsApp.

**Perbaikan:** Mendukung gilingan dan varian dengan harga berbeda.

## US-13 PWA

**Prompt:** Kerjakan US-13. Tambahkan manifest dan ikon agar katalog dapat dipasang.

**Hasil:** Web app manifest terhubung, ikon tersedia, dan Service Worker terdaftar.

**Perbaikan:** Ditambahkan halaman offline dan layar mulai PWA.

## US-14 Deskripsi produk dengan AI

**Prompt:** Kerjakan US-14. Buat deskripsi otomatis dari nama dan kategori melalui Gemini di server.

**Hasil:** Tombol menghasilkan deskripsi dan mengisinya ke form sebelum disimpan.

**Perbaikan:** Kunci Gemini hanya dibaca dari environment server dan error ditangani jelas.

## US-15 Urutkan produk

**Prompt:** Kerjakan US-15. Tambahkan urutan termurah, termahal, dan terbaru.

**Hasil:** Pilihan urutan diterapkan pada query katalog.

**Perbaikan:** Urutan unggulan admin menjadi prioritas untuk mode terbaru/bawaan.

## US-16 Paginasi

**Prompt:** Kerjakan US-16. Batasi produk per halaman dan buat navigasi halaman.

**Hasil:** Katalog membatasi 12 produk per halaman dan menghitung jumlah halaman dari database.

**Perbaikan:** Admin juga memiliki pencarian dan pilihan 10, 15, 50, atau 100 data.

## US-17 Produk terkait

**Prompt:** Kerjakan US-17. Tampilkan produk lain dengan kategori yang sama.

**Hasil:** Halaman detail menampilkan beberapa produk terkait dan mengecualikan produk yang dibuka.

**Perbaikan:** Pengambilan data memakai query server dan mengabaikan produk nonaktif.

## US-18 Galeri foto

**Prompt:** Kerjakan US-18. Tambahkan beberapa foto pada satu produk.

**Hasil:** Produk dapat menyimpan `foto_urls` dan halaman detail menampilkan galeri serta thumbnail.

**Perbaikan:** Fallback tetap normal untuk produk dengan satu foto atau tanpa foto.

## US-19 Status stok

**Prompt:** Kerjakan US-19. Tambahkan status dan jumlah stok.

**Hasil:** Produk habis ditandai dan tombol pemesanan dinonaktifkan atau disembunyikan.

**Perbaikan:** Migrasi stok menjaga nilai bawaannya aman dan mendukung kolom stok.

## US-20 Harga diskon dan badge

**Prompt:** Kerjakan US-20. Tambahkan harga diskon, harga normal, dan badge.

**Hasil:** Harga normal dicoret saat ada diskon dan badge ditampilkan pada kartu/detail.

**Perbaikan:** Harga diskon tidak boleh lebih tinggi dari harga normal pada validasi admin.

## US-21 Keranjang

**Prompt:** Kerjakan US-21. Buat keranjang dan pesan seluruh isi melalui WhatsApp.

**Hasil:** Pengunjung dapat menambah beberapa produk dan mengirim satu pesan gabungan.

**Perbaikan:** Keranjang tersimpan sementara di browser dan mendukung jumlah setiap item.

## US-22 Tentang dan kontak toko

**Prompt:** Kerjakan US-22. Buat halaman `/tentang` untuk nama, alamat, jam buka, dan WhatsApp toko.

**Hasil:** Halaman tentang menampilkan identitas toko dari pengaturan database.

**Perbaikan:** Header dan footer juga memakai pengaturan toko dengan fallback lokal.

## US-23 Bagikan dan salin tautan

**Prompt:** Kerjakan US-23. Tambahkan tombol bagikan atau salin tautan produk.

**Hasil:** Tombol dapat memakai Web Share API dan menyediakan fallback menyalin tautan.

**Perbaikan:** Status berhasil atau gagal disampaikan kepada pengguna.

## US-24 Favorit

**Prompt:** Kerjakan US-24. Simpan produk favorit di browser.

**Hasil:** Pengunjung dapat menandai favorit dan membukanya di `/favorit`.

**Perbaikan:** Favorit menggunakan penyimpanan browser sehingga tidak memerlukan akun.

## US-25 Mode gelap

**Prompt:** Kerjakan US-25. Tambahkan toggle mode terang dan gelap.

**Hasil:** Tema dapat dipilih dan disimpan untuk kunjungan berikutnya.

**Perbaikan:** Komponen memakai token warna global dan tetap konsisten di halaman admin.

## US-26 SEO dan Open Graph

**Prompt:** Kerjakan US-26. Tambahkan metadata dan Open Graph untuk katalog dan detail produk.

**Hasil:** Setiap halaman menyediakan judul serta metadata dasar; detail memakai data produk.

**Perbaikan:** Gambar produk dipakai sebagai metadata visual jika tersedia.

## US-27 sitemap dan robots

**Prompt:** Kerjakan US-27. Tambahkan `sitemap.xml` dan `robots.txt`.

**Hasil:** Route sitemap dan robots tersedia untuk mesin pencari.

**Perbaikan:** Sitemap dapat dibangun dari URL aplikasi dan data produk server.

## US-28 404 dan loading

**Prompt:** Kerjakan US-28. Buat halaman tidak ditemukan dan loading khusus.

**Hasil:** Produk tidak ada menuju tampilan 404 yang jelas; halaman admin memiliki loading state.

**Perbaikan:** Pesan error pengguna dibuat singkat dan mudah dipahami.

## US-29 Upload foto

**Prompt:** Kerjakan US-29. Upload foto produk ke Supabase Storage bucket `produk`.

**Hasil:** Foto dapat diunggah melalui Server Action dan URL publik disimpan pada produk.

**Perbaikan:** Membatasi jenis gambar, ukuran maksimal 5 MB, dan mendukung URL gambar eksternal aman.

## US-30 Dashboard ringkasan

**Prompt:** Kerjakan US-30. Buat ringkasan jumlah produk dan status katalog di admin.

**Hasil:** Dashboard menampilkan total produk, tampilan per halaman, status katalog, dan data per kategori.

**Perbaikan:** Ditambah produk terlaris berdasarkan klik WhatsApp.

## US-31 Kelola kategori

**Prompt:** Kerjakan US-31. Tambahkan halaman admin untuk mengelola kategori.

**Hasil:** Admin dapat menambah, mengubah, dan menghapus kategori.

**Perbaikan:** Semua aksi kategori diperiksa login di Server Action.

## US-32 Aktifkan atau nonaktifkan produk

**Prompt:** Kerjakan US-32. Tambahkan status aktif pada produk.

**Hasil:** Admin dapat mengaktifkan atau menonaktifkan produk dan katalog hanya menampilkan produk aktif.

**Perbaikan:** Status ditambahkan ke form produk serta daftar admin.

## US-33 Pencarian dan paginasi admin

**Prompt:** Kerjakan US-33. Tambahkan pencarian dan paginasi khusus daftar admin.

**Hasil:** Daftar admin dapat dicari berdasarkan nama dan dibagi beberapa halaman.

**Perbaikan:** Ukuran halaman dapat dipilih dan halaman yang tidak valid dikembalikan ke batas valid.

## US-34 Validasi server

**Prompt:** Kerjakan US-34. Validasi semua form admin di server.

**Hasil:** Nama, harga, kategori, stok, diskon, dan form sensitif ditolak jika tidak valid.

**Perbaikan:** Pesan error dipertahankan pada query redirect dan ditampilkan pada field yang bersangkutan.

## US-35 Ekspor CSV

**Prompt:** Kerjakan US-35. Tambahkan ekspor daftar produk ke CSV.

**Hasil:** `/admin/export` menghasilkan CSV dan dapat diunduh dari admin.

**Perbaikan:** Tipe konten dan nama file disiapkan untuk unduhan browser.

## US-36 Terakhir dilihat

**Prompt:** Kerjakan US-36. Catat produk yang baru dilihat pengunjung.

**Hasil:** Riwayat terakhir dilihat ditampilkan di katalog dan tersimpan di browser.

**Perbaikan:** Produk yang sudah tidak tersedia tidak ditampilkan sebagai hasil utama.

## US-37 Bandingkan produk

**Prompt:** Kerjakan US-37. Tambahkan perbandingan maksimal dua produk.

**Hasil:** Pengunjung dapat memilih dua produk dan membuka `/bandingkan`.

**Perbaikan:** Perbandingan menampilkan foto, harga, kategori, deskripsi, dan status terkait.

## US-38 Ulasan dan rating

**Prompt:** Kerjakan US-38. Tambahkan form ulasan dan rating pada detail produk.

**Hasil:** Pengunjung dapat mengirim ulasan yang kemudian tampil sesuai status moderasi.

**Perbaikan:** Validasi rating 1–5 dan data disimpan ke tabel ulasan.

## US-39 Moderasi ulasan

**Prompt:** Kerjakan US-39. Tambahkan halaman moderasi ulasan admin.

**Hasil:** Admin dapat menyetujui atau menolak ulasan.

**Perbaikan:** Aksi moderasi dilindungi login dan diproses sebagai Server Action.

## US-40 Catat klik WhatsApp

**Prompt:** Kerjakan US-40. Simpan event klik tombol pesan WhatsApp.

**Hasil:** Klik dicatat melalui route API beserta produk dan waktu.

**Perbaikan:** Pencatatan hanya mengirim data yang dibutuhkan dan tidak membocorkan kunci server.

## US-41 Produk terlaris

**Prompt:** Kerjakan US-41. Tampilkan lima produk paling sering diklik WhatsApp pada dashboard.

**Hasil:** Dashboard mengelompokkan record klik berdasarkan produk.

**Perbaikan:** Produk dengan data klik tetapi tanpa nama menggunakan label aman.

## US-42 Banner promo

**Prompt:** Kerjakan US-42. Tambahkan banner promo aktif di beranda.

**Hasil:** Admin dapat menyimpan judul, teks, gambar, tautan, dan status banner.

**Perbaikan:** Hanya banner aktif terbaru yang ditampilkan di katalog.

## US-43 Pengaturan toko

**Prompt:** Kerjakan US-43. Kelola nama toko, tagline, nomor WhatsApp, alamat, dan jam buka dari admin.

**Hasil:** Pengaturan tersimpan di tabel `pengaturan_toko` dan dipakai halaman publik.

**Perbaikan:** Nomor WhatsApp dinormalisasi serta nama dan identitas lokal dipakai sebagai cadangan.

## US-44 Kelola akun admin

**Prompt:** Kerjakan US-44. Buat halaman daftar dan pengelolaan akun admin.

**Hasil:** Admin dapat melihat akun, menambah admin melalui Supabase Auth, dan menonaktifkan atau menghapus akun lain.

**Perbaikan:** Akun sendiri tidak dapat dinonaktifkan atau dihapus; aksi akun diproses di server dengan admin client.

## US-45 Log aktivitas admin

**Prompt:** Kerjakan US-45. Catat aktivitas tambah, ubah, hapus produk dan tampilkan 50 log terakhir.

**Hasil:** Tabel `log_aktivitas_admin` menyimpan admin, aksi, target, detail, dan waktu; halaman admin menampilkannya.

**Perbaikan:** Migrasi US-44–US-46 disiapkan dan halaman menampilkan petunjuk jika tabel belum dijalankan.

## US-46 Impor produk dari CSV

**Prompt:** Kerjakan US-46. Tambahkan unggah dan impor produk dari CSV.

**Hasil:** CSV divalidasi per baris, baris valid disimpan sekaligus, dan ringkasan berhasil/gagal ditampilkan beserta nomor baris.

**Perbaikan:** Form menyediakan template CSV dan hasil impor dapat dibaca melalui parameter halaman.

## US-47 Urutan tampil produk

**Prompt:** Kerjakan US-47. Tambahkan kolom urutan dan kontrol naik/turun untuk produk.

**Hasil:** Admin dapat mengubah urutan produk, dan katalog mengikuti nilai `urutan`.

**Perbaikan:** Migrasi menambahkan kolom dan indeks urutan.

## US-48 Varian harga

**Prompt:** Kerjakan US-48. Buat tabel varian produk dan pilihan ukuran/harga.

**Hasil:** Admin dapat mengelola nama dan harga varian; detail produk menampilkan pilihan dan harga berubah.

**Perbaikan:** Pesan WhatsApp memuat varian beserta harga yang dipilih.

## US-49 Halaman kategori

**Prompt:** Kerjakan US-49. Buat `/kategori/[slug]` dan tautkan nama kategori.

**Hasil:** Halaman khusus menampilkan produk kategori sesuai slug dari database.

**Perbaikan:** Kategori tidak ditemukan menampilkan halaman 404; kartu dan detail memiliki tautan kategori.

## US-50 Asisten AI produk

**Prompt:** Kerjakan US-50. Tambahkan kotak tanya jawab AI pada halaman detail produk.

**Hasil:** Pertanyaan dipanggil melalui route server, dijawab Gemini berdasarkan data satu produk, dan dibatasi 500 karakter.

**Perbaikan:** Rate limit dasar, timeout 10 detik, mode fallback, dan pesan error khusus ditambahkan.

## Debugging dan pemeliharaan

### Migrasi database US-44 sampai US-46

**Prompt:** Tambahkan tabel log aktivitas tanpa mengubah schema atau menonaktifkan RLS.

**Hasil:** `docs/migrasi-us44-us46.sql` membuat `log_aktivitas_admin` dan policy baca untuk admin.

**Perbaikan:** UI memberi petunjuk jalankan migrasi jika tabel belum tersedia.

### Migrasi US-47 sampai US-49

**Prompt:** Tambahkan urutan produk, tabel varian, dan indeks yang diperlukan.

**Hasil:** `docs/migrasi-us47-us49.sql` menambah `produk.urutan`, tabel `varian_produk`, policy RLS, dan indeks.

**Perbaikan:** Query tetap memiliki fallback jika migrasi baru belum dijalankan.

### Keamanan dan konsistensi

**Prompt:** Pastikan akses Supabase dan environment variable sesuai aturan proyek.

**Hasil:** Akses Supabase dikerjakan dari server, environment rahasia tidak memakai prefix `NEXT_PUBLIC_`, dan RLS tetap aktif.

**Perbaikan:** Menggunakan koneksi rahasia untuk pembacaan publik dan koneksi sesi untuk aksi admin.

## [SENDIRI] Ringkasan versi aplikasi

**Prompt:** Perbarui jurnal prompt sesuai implementasi aplikasi versi terbaru.

**Hasil:** Jurnal mencakup seluruh US-01 sampai US-50, fitur migrasi, keamanan, dan komponen terbaru.

**Perbaikan:** PROMPTS.md tetap dapat dipakai sebagai bukti proses, pengujian, dan bahan laporan workshop.

## Tentang aplikasi

- **Nama usaha:**
- **Pembuat:**
- **Link aplikasi:**
- **Fitur bonus yang dikerjakan:** US-07 sampai US-50
