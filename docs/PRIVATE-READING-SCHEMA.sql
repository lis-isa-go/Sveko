-- Applied in Supabase; the private seed is intentionally not stored in GitHub.
create table public.sveko_private_books (
user_id uuid not null references auth.users(id) on delete cascade,
book_id text not null check (book_id in ('yrke','lakare','medicinsk','facit')),
pages jsonb not null check (jsonb_typeof(pages)='array'),
source_version text not null default '2026-12-28',
primary key(user_id,book_id),
check (jsonb_array_length(pages)=case book_id when 'yrke' then 127 when 'lakare' then 116 when 'medicinsk' then 136 when 'facit' then 5 end)
);
alter table public.sveko_private_books enable row level security;
alter table public.sveko_private_books force row level security;
revoke all on table public.sveko_private_books from public, anon, authenticated;
grant select on table public.sveko_private_books to authenticated;
create policy "Private book owner reads only" on public.sveko_private_books for select to authenticated using ((select auth.uid())=user_id);
