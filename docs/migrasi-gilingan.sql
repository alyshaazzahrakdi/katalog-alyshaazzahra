-- Tambahkan kolom gilingan (Grind / Giling) pada tabel produk.
-- Jalankan sekali di Supabase SQL Editor.
alter table public.produk
  add column if not exists gilingan jsonb not null default '["Bean / Biji","Fine / Halus","Medium / Sedang","Coarse / Kasar"]'::jsonb;
