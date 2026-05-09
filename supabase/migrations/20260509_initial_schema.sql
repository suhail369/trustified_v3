-- Enums
create type product_status as enum ('pass', 'fail', 'gold', 'nmr');
create type certification_level as enum ('standard', 'gold', 'nmr');
create type brand_certification_status as enum ('certified', 'not_certified', 'gold_certified');

-- Brands
create table brands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  logo_url text,
  website_url text,
  certification_status brand_certification_status
);

-- Products
create table products (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text not null,
  brand_id uuid references brands(id),
  slug text unique not null,
  category text,
  batch_number text,
  test_date date,
  status product_status,
  certification_level certification_level,
  lab_name text,
  lab_report_url text,
  product_image_url text,
  purchase_link text,
  youtube_url text,
  is_published boolean default true,
  test_parameters jsonb
);

-- Admin users
create table admin_users (
  id uuid primary key references auth.users(id),
  email text,
  name text,
  role text default 'editor'
);

-- RLS
alter table brands enable row level security;
alter table products enable row level security;
alter table admin_users enable row level security;

-- Public read for published products and all brands
create policy "public read products" on products
  for select using (is_published = true);

create policy "public read brands" on brands
  for select using (true);

-- Admin full access
create policy "admin all products" on products
  for all using (
    exists (select 1 from admin_users where id = auth.uid())
  );

create policy "admin all brands" on brands
  for all using (
    exists (select 1 from admin_users where id = auth.uid())
  );

create policy "admin read own record" on admin_users
  for select using (id = auth.uid());

-- Storage buckets
insert into storage.buckets (id, name, public)
values
  ('product-images', 'product-images', true),
  ('lab-reports', 'lab-reports', true)
on conflict (id) do nothing;

create policy "public read product-images" on storage.objects
  for select using (bucket_id = 'product-images');

create policy "public read lab-reports" on storage.objects
  for select using (bucket_id = 'lab-reports');

create policy "admin write product-images" on storage.objects
  for all using (
    bucket_id = 'product-images'
    and exists (select 1 from admin_users where id = auth.uid())
  );

create policy "admin write lab-reports" on storage.objects
  for all using (
    bucket_id = 'lab-reports'
    and exists (select 1 from admin_users where id = auth.uid())
  );
