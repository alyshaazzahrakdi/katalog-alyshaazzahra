-- Tambahkan kolom terjual pada tabel produk.
-- Jalankan sekali di Supabase SQL Editor.
alter table public.produk
  add column if not exists terjual integer not null default 0 check (terjual >= 0);
