-- ============================================================================
-- HOLBÆK RED DEVILS — TRÆNERHUB (SUPABASE SCHEMA & SIKKERHEDSREGLER)
-- Kør denne fil én gang i Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. PROFILER & GODKENDELSESSTATUS
-- Nye brugere oprettes automatisk med status = 'pending' og skal godkendes af en admin.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null,
  coach_key text,
  role text not null default 'pending' check (role in ('pending', 'approved', 'admin', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Hjælpefunktioner til sikker adgangskontrol (RLS)
create or replace function public.is_approved_user()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('approved', 'admin')
  );
$$;

create or replace function public.is_admin_user()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

-- Trigger: Opret automatisk en profil ved brugeroprettelse.
-- Den allerførste bruger i systemet bliver automatisk 'admin', alle efterfølgende bliver 'pending'.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  user_count integer;
  assigned_role text;
begin
  select count(*) into user_count from public.profiles;
  if user_count = 0 then
    assigned_role := 'admin';
  else
    assigned_role := 'pending';
  end if;

  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    assigned_role
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RLS-regler for profiles
drop policy if exists "Brugere kan se egen profil" on public.profiles;
create policy "Brugere kan se egen profil"
  on public.profiles for select
  using (auth.uid() = id or public.is_approved_user());

drop policy if exists "Kun admin kan opdatere profiler og godkende" on public.profiles;
create policy "Kun admin kan opdatere profiler og godkende"
  on public.profiles for update
  using (public.is_admin_user())
  with check (public.is_admin_user());

drop policy if exists "Kun admin kan slette profiler" on public.profiles;
create policy "Kun admin kan slette profiler"
  on public.profiles for delete
  using (public.is_admin_user());

-- 2. TRÆNINGSKALENDER (2026–2029)
create table if not exists public.trainings (
  id text primary key,
  date date not null,
  year integer not null,
  month integer not null,
  title text not null default 'Ordinær træning',
  time text not null default '18:30 – 20:30',
  location text not null default 'Arenavej 1, Holbæk',
  is_holiday boolean not null default false,
  responsible text not null default 'Ikke tildelt',
  note text not null default '',
  attendance jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.trainings enable row level security;

drop policy if exists "Godkendte trænere kan se træninger" on public.trainings;
create policy "Godkendte trænere kan se træninger"
  on public.trainings for select
  using (public.is_approved_user());

drop policy if exists "Godkendte trænere kan opdatere træninger" on public.trainings;
create policy "Godkendte trænere kan opdatere træninger"
  on public.trainings for update
  using (public.is_approved_user())
  with check (public.is_approved_user());

drop policy if exists "Kun admin kan oprette træninger" on public.trainings;
create policy "Kun admin kan oprette træninger"
  on public.trainings for insert
  with check (public.is_admin_user());

drop policy if exists "Kun admin kan slette træninger" on public.trainings;
create policy "Kun admin kan slette træninger"
  on public.trainings for delete
  using (public.is_admin_user());

-- 3. TRÆNERDOKUMENTER & LINKS
create table if not exists public.documents (
  id text primary key,
  code text not null,
  version text not null default 'v1.0',
  title text not null,
  category text not null default 'Organisation',
  summary text not null default '',
  url text not null default '',
  updated text not null default '',
  created_at timestamptz not null default now()
);

alter table public.documents enable row level security;

drop policy if exists "Godkendte trænere kan se dokumenter" on public.documents;
create policy "Godkendte trænere kan se dokumenter"
  on public.documents for select
  using (public.is_approved_user());

drop policy if exists "Kun admin kan oprette dokumenter" on public.documents;
create policy "Kun admin kan oprette dokumenter"
  on public.documents for insert
  with check (public.is_admin_user());

drop policy if exists "Kun admin kan opdatere dokumenter" on public.documents;
create policy "Kun admin kan opdatere dokumenter"
  on public.documents for update
  using (public.is_admin_user())
  with check (public.is_admin_user());

drop policy if exists "Kun admin kan slette dokumenter" on public.documents;
create policy "Kun admin kan slette dokumenter"
  on public.documents for delete
  using (public.is_admin_user());
