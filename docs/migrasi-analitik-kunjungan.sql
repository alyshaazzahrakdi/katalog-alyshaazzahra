-- Tabel kunjungan halaman detail produk untuk analitik produk paling sering dan jarang dikunjungi.
-- Jalankan sekali di Supabase SQL Editor.
create table if not exists public.kunjungan_produk (
  id bigint generated always as identity primary key,
  produk_id bigint not null references public.produk(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists kunjungan_produk_produk_id_idx on public.kunjungan_produk (produk_id);

alter table public.kunjungan_produk enable row level security;

drop policy if exists "admin_baca_kunjungan_produk" on public.kunjungan_produk;
create policy "admin_baca_kunjungan_produk" on public.kunjungan_produk
  for select to authenticated using (true);
