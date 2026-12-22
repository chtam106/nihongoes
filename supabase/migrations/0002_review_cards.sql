-- Review progress, one row per card, so a sync sends and fetches only the cards
-- that changed (the rest of the account stays in user_data). A card taken off
-- the review list keeps its row with `card` null, so other devices remove it too.
create table if not exists public.review_cards (
  user_id uuid not null references auth.users (id) on delete cascade,
  card_id text not null check (char_length(card_id) between 1 and 200),
  -- The card's schedule (due, interval, ease, ...); null once removed from the list.
  card jsonb,
  -- Set by the server on every write: a browser fetches the rows changed after the last one it saw.
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id)
);

create index if not exists review_cards_user_updated on public.review_cards (user_id, updated_at);

create or replace function public.review_cards_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists review_cards_touch on public.review_cards;
create trigger review_cards_touch
  before insert or update on public.review_cards
  for each row execute function public.review_cards_touch();

alter table public.review_cards enable row level security;

-- Each signed-in learner sees and writes only their own cards.
drop policy if exists "Read own cards" on public.review_cards;
create policy "Read own cards" on public.review_cards
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Insert own cards" on public.review_cards;
create policy "Insert own cards" on public.review_cards
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Update own cards" on public.review_cards;
create policy "Update own cards" on public.review_cards
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- No delete policy: deleting the account (auth.users) removes the rows through the cascade.
