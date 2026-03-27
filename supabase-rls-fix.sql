-- ============================================================
-- Fix RLS policies so products are publicly readable
-- Run this in: Supabase Dashboard → SQL Editor
-- ============================================================

-- Drop any existing policies on products table
drop policy if exists "Anyone can read products" on products;
drop policy if exists "Public read products" on products;
drop policy if exists "Enable read access for all users" on products;

-- Re-create a clean public read policy
create policy "Public read products"
  on products
  for select
  to anon, authenticated
  using (true);

-- Verify RLS is enabled (should already be, but just in case)
alter table products enable row level security;

-- Quick check — run this to confirm your products are visible via anon role:
-- set role anon;
-- select id, name, price from products limit 5;
-- reset role;
