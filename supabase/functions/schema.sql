-- Run this in Supabase SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  deposit numeric(14,2) not null default 1000 check (deposit > 0),
  completed_doors integer[] not null default '{}',
  exam_count integer not null default 0 check (exam_count >= 0 and exam_count <= 7),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read their own profile"
on public.profiles for select to authenticated
using (auth.uid() = id);

create policy "Users can insert their own profile"
on public.profiles for insert to authenticated
with check (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

create index if not exists profiles_username_lower_idx
on public.profiles (lower(username));

-- NOTE: username-login must be deployed as a Supabase Edge Function.
-- Do not expose the Supabase service_role key in this website.


-- Create a profile automatically when a new Auth user is registered.
-- Username uniqueness is enforced by a unique index (case-insensitive).
create unique index if not exists profiles_username_unique_ci
on public.profiles (lower(username))
where username is not null;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, username, full_name)
  values (
    new.id,
    lower(new.raw_user_meta_data ->> 'username'),
    new.raw_user_meta_data ->> 'full_name'
  )
  on conflict (id) do update
    set username = excluded.username,
        full_name = excluded.full_name;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
