-- Synced learner data: one row per account holding the same JSON the Google Drive
-- file used to hold (flashcard collections, review progress, synced settings).
create table if not exists public.user_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  -- Bumped on every write; a browser pushes only when the row is still at the version it last read.
  version bigint not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

-- Each signed-in learner sees and writes only their own row.
drop policy if exists "Read own data" on public.user_data;
create policy "Read own data" on public.user_data
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Insert own data" on public.user_data;
create policy "Insert own data" on public.user_data
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Update own data" on public.user_data;
create policy "Update own data" on public.user_data
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- No delete policy: deleting the account (auth.users) removes the row through the cascade.
