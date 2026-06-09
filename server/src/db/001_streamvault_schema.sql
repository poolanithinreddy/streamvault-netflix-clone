create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'standard', 'premium')),
  created_at timestamptz not null default now()
);

create table if not exists public.watchlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  tmdb_id integer not null,
  media_type text not null check (media_type in ('movie', 'tv')),
  title text not null,
  poster_path text,
  added_at timestamptz not null default now(),
  unique (user_id, tmdb_id, media_type)
);

create table if not exists public.watch_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  tmdb_id integer not null,
  media_type text not null check (media_type in ('movie', 'tv')),
  title text not null,
  poster_path text,
  progress_seconds integer not null default 0,
  duration_seconds integer,
  watched_at timestamptz not null default now(),
  unique (user_id, tmdb_id, media_type)
);

create table if not exists public.ratings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  tmdb_id integer not null,
  media_type text not null check (media_type in ('movie', 'tv')),
  rating integer not null check (rating between 1 and 5),
  created_at timestamptz not null default now(),
  unique (user_id, tmdb_id, media_type)
);

alter table public.profiles enable row level security;
alter table public.watchlist enable row level security;
alter table public.watch_history enable row level security;
alter table public.ratings enable row level security;

create policy "profiles are self readable" on public.profiles for select using (auth.uid() = id);
create policy "profiles are self insertable" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles are self updatable" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "watchlist self read" on public.watchlist for select using (auth.uid() = user_id);
create policy "watchlist self insert" on public.watchlist for insert with check (auth.uid() = user_id);
create policy "watchlist self update" on public.watchlist for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "watchlist self delete" on public.watchlist for delete using (auth.uid() = user_id);

create policy "history self read" on public.watch_history for select using (auth.uid() = user_id);
create policy "history self insert" on public.watch_history for insert with check (auth.uid() = user_id);
create policy "history self update" on public.watch_history for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "history self delete" on public.watch_history for delete using (auth.uid() = user_id);

create policy "ratings self read" on public.ratings for select using (auth.uid() = user_id);
create policy "ratings self insert" on public.ratings for insert with check (auth.uid() = user_id);
create policy "ratings self update" on public.ratings for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "ratings self delete" on public.ratings for delete using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username, avatar_url, plan)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    'free'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
