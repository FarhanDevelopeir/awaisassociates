-- Awais Associates: database, permissions and photo storage.
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Safe to run again; it never deletes projects.

-- 1. Who may manage the website -------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Nobody can add themselves: there is no insert policy and no insert grant.
revoke all on public.admins from anon, authenticated;

-- 2. Projects --------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 2 and 120),
  developer text not null default '',
  society text not null,
  type text not null check (type in ('residential', 'commercial', 'mixed')),
  status text not null check (status in ('ready', 'under-construction', 'booking-open')),
  location text not null,
  sizes text[] not null default '{}',
  price_from bigint not null default 0 check (price_from >= 0),
  down_payment text not null default '',
  installments text not null default '',
  possession text not null default '',
  amenities text[] not null default '{}',
  highlights text[] not null default '{}',
  gallery jsonb not null default '[]' check (jsonb_typeof(gallery) = 'array'),
  featured boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists projects_touch on public.projects;
create trigger projects_touch before update on public.projects
  for each row execute function public.touch_updated_at();

alter table public.projects enable row level security;
revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;

drop policy if exists "Anyone reads published projects" on public.projects;
create policy "Anyone reads published projects" on public.projects
  for select to anon, authenticated using (published);

drop policy if exists "Admin manages projects" on public.projects;
create policy "Admin manages projects" on public.projects
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- 3. Photo storage ----------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-photos', 'project-photos', true, 5242880, array['image/jpeg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admin manages project photos" on storage.objects;
create policy "Admin manages project photos" on storage.objects
  for all to authenticated
  using (bucket_id = 'project-photos' and (select public.is_admin()))
  with check (bucket_id = 'project-photos' and (select public.is_admin()));
