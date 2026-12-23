-- Flashcard collections, one row per collection the learner made (or built-in one
-- they changed), so editing a collection sends that collection only. A deleted one
-- keeps its row with `collection` null, so other devices delete it too. An account
-- from before this table holds them in user_data.data.store: its next sync moves them here.
create table if not exists public.flashcard_collections (
  user_id uuid not null references auth.users (id) on delete cascade,
  collection_id text not null check (char_length(collection_id) between 1 and 200),
  -- { name, cards }; null once the learner deleted the collection (or undid a built-in's edits).
  collection jsonb,
  -- Set by the server on every write: a browser fetches the rows changed after the last one it saw.
  updated_at timestamptz not null default now(),
  primary key (user_id, collection_id)
);

create index if not exists flashcard_collections_user_updated on public.flashcard_collections (user_id, updated_at);

create or replace function public.flashcard_collections_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists flashcard_collections_touch on public.flashcard_collections;
create trigger flashcard_collections_touch
  before insert or update on public.flashcard_collections
  for each row execute function public.flashcard_collections_touch();

alter table public.flashcard_collections enable row level security;

-- Each signed-in learner sees and writes only their own collections.
drop policy if exists "Read own collections" on public.flashcard_collections;
create policy "Read own collections" on public.flashcard_collections
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Insert own collections" on public.flashcard_collections;
create policy "Insert own collections" on public.flashcard_collections
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Update own collections" on public.flashcard_collections;
create policy "Update own collections" on public.flashcard_collections
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- No delete policy: deleting the account (auth.users) removes the rows through the cascade.
