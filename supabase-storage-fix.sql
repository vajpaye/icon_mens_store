-- Run this in Supabase SQL Editor to fix Storage policies
-- =========================================================

-- First ensure the bucket exists and is public
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'products',
  'products',
  true,
  5242880,  -- 5MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

-- Drop existing policies if any
drop policy if exists "Public read product images" on storage.objects;
drop policy if exists "Service role upload product images" on storage.objects;
drop policy if exists "Service role delete product images" on storage.objects;

-- Allow ANYONE to read files from the products bucket (public catalogue)
create policy "Public read product images"
  on storage.objects for select
  using (bucket_id = 'products');

-- Allow ALL uploads to the products bucket (no auth required for admin uploads via service role)
create policy "Allow all uploads to products"
  on storage.objects for insert
  with check (bucket_id = 'products');

-- Allow all updates
create policy "Allow all updates to products"
  on storage.objects for update
  using (bucket_id = 'products');

-- Allow all deletes
create policy "Allow all deletes from products"
  on storage.objects for delete
  using (bucket_id = 'products');
