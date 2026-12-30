begin;
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (length(trim(title)) between 1 and 120),
  body text not null check (length(trim(body)) between 1 and 5000),
  created_at timestamptz not null default now()
);
alter table public.notes enable row level security;
revoke all on public.notes from anon, authenticated;
grant select, delete on public.notes to authenticated;
grant insert(title,body), update(title,body) on public.notes to authenticated;
create policy own_notes on public.notes for all to authenticated
using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
commit;
