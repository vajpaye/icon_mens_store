-- ============================================================
-- Threads & Co. — Supabase Schema
-- Run this in Supabase → SQL Editor
-- ============================================================

-- Products table
create table if not exists products (
  id          text primary key default 'p' || substr(md5(random()::text), 1, 8),
  name        text not null,
  category    text not null,
  price       integer not null,           -- in paise or rupees (store as rupees integer)
  original_price integer,
  description text not null default '',
  sizes       text[] not null default '{}',
  colors      text[] not null default '{}',
  images      text[] not null default '{}',
  badge       text check (badge in ('new','sale','bestseller') or badge is null),
  in_stock    boolean not null default true,
  featured    boolean not null default false,
  created_at  timestamptz not null default now()
);

-- Enable RLS
alter table products enable row level security;

-- Public can read all products
create policy "products_public_read" on products
  for select using (true);

-- Only service role can write (admin operations use service role key)
create policy "products_service_write" on products
  for all using (auth.role() = 'service_role');

-- Storage bucket for product images
insert into storage.buckets (id, name, public)
  values ('products', 'products', true)
  on conflict (id) do nothing;

-- Allow public to read images
create policy "storage_public_read" on storage.objects
  for select using (bucket_id = 'products');

-- Allow service role to upload/delete images
create policy "storage_service_write" on storage.objects
  for all using (bucket_id = 'products' and auth.role() = 'service_role');

-- ============================================================
-- Seed data — initial products
-- ============================================================
insert into products (id, name, category, price, original_price, description, sizes, colors, images, badge, in_stock, featured) values
('p001', 'Classic Oxford Shirt', 'formal-shirts', 899, 1299,
 'A timeless Oxford shirt crafted from 100% premium cotton. Features a button-down collar, chest pocket, and a relaxed fit perfect for office or smart-casual occasions.',
 ARRAY['S','M','L','XL','XXL'], ARRAY['White','Sky Blue','Light Pink'], ARRAY[]::text[], 'sale', true, true),

('p002', 'Linen Crew Tee', 'casual-tshirts', 599, null,
 'Breathable linen-blend crew neck tee. Lightweight and airy — perfect for Hyderabad summers. Preshrunk fabric ensures a consistent fit after washing.',
 ARRAY['S','M','L','XL'], ARRAY['Sage Green','Off White','Navy'], ARRAY[]::text[], 'new', true, true),

('p003', 'Slim Blazer — Charcoal', 'jackets', 2499, 3200,
 'A sharp slim-fit blazer in charcoal grey with a subtle texture. Fully lined, two-button front, notch lapel. Works with both formal trousers and dark jeans.',
 ARRAY['M','L','XL'], ARRAY['Charcoal'], ARRAY[]::text[], 'sale', true, true),

('p004', 'Slim Chino Trousers', 'trousers', 1199, null,
 'Modern slim-fit chinos made from a cotton-stretch blend for all-day comfort. Side pockets, back welt pockets, and a flat front.',
 ARRAY['30','32','34','36'], ARRAY['Khaki','Navy','Olive'], ARRAY[]::text[], 'new', true, true),

('p005', 'Mandarin Collar Shirt', 'formal-shirts', 749, 999,
 'A contemporary mandarin collar shirt in fine cotton. Clean and minimal — pairs well with trousers or jeans.',
 ARRAY['S','M','L','XXL'], ARRAY['White','Black','Cream'], ARRAY[]::text[], 'sale', true, false),

('p006', 'Woolen Muffler Scarf', 'accessories', 349, null,
 'Soft woolen muffler scarf in a classic plaid pattern. Warm, generous length, and a style upgrade for winter outfits.',
 ARRAY['One Size'], ARRAY['Navy Plaid','Black & Grey','Camel'], ARRAY[]::text[], null, true, false),

('p007', 'Oversized Graphic Tee', 'casual-tshirts', 499, null,
 'Drop-shoulder oversized tee with a bold chest graphic. 100% combed cotton. Pre-washed for a soft, lived-in feel.',
 ARRAY['S','M','L','XL'], ARRAY['Black','White','Washed Grey'], ARRAY[]::text[], 'bestseller', true, true),

('p008', 'Cargo Trousers', 'trousers', 1399, null,
 'Relaxed-fit cargo trousers with side cargo pockets. Durable twill fabric, adjustable waistband, and a utilitarian aesthetic.',
 ARRAY['30','32','34','36','38'], ARRAY['Olive','Black','Stone'], ARRAY[]::text[], 'new', true, false)

on conflict (id) do nothing;
