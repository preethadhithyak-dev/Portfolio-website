-- KINOFORM Studio — Supabase Schema

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  client text not null,
  category text not null,
  year text not null,
  duration text not null,
  role text not null,
  aspect_ratio text default '16:9',
  featured boolean default false,
  thumbnail_url text not null,
  video_url text not null,
  synopsis text not null,
  deliverables text[] default '{}',
  credits jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table public.projects enable row level security;

create policy "Public read access for projects"
  on public.projects
  for select
  using (true);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  scope text not null,
  budget text not null,
  timeline text,
  brief text not null,
  created_at timestamptz default now()
);

alter table public.inquiries enable row level security;

create policy "Allow public inquiry submissions"
  on public.inquiries
  for insert
  with check (true);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  file_path text not null,
  public_url text not null,
  mime_type text not null,
  file_size bigint not null,
  uploaded_by uuid references auth.users(id),
  created_at timestamptz default now()
);

alter table public.media_assets enable row level security;

create policy "Authenticated users can manage media_assets"
  on public.media_assets
  for all
  to authenticated
  using (auth.uid() = uploaded_by)
  with check (auth.uid() = uploaded_by);
