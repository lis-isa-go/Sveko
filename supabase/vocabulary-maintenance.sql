create extension if not exists http with schema extensions;
create extension if not exists pg_cron;
create schema if not exists sveko_maintenance;
revoke all on schema sveko_maintenance from public, anon, authenticated;
create table if not exists sveko_maintenance.vocabulary_runs(
  id bigint generated always as identity primary key,
  ran_at timestamptz not null default now(), revision text, status text not null,
  pending_before integer, resolved integer, pending_after integer, books_queued integer, note text
);
alter table sveko_maintenance.vocabulary_runs enable row level security;
revoke all on all tables in schema sveko_maintenance from public, anon, authenticated;
create or replace function sveko_maintenance.review_vocabulary()
returns void language plpgsql security invoker set search_path = pg_catalog, public, extensions as $$
declare response extensions.http_response; catalog jsonb; before_count integer; after_count integer; done_count integer; book_count integer; latest_rev text;
begin
  if not pg_try_advisory_xact_lock(726021228) then return; end if;
  select count(*) into before_count from public.sveko_vocabulary_requests where resolved_at is null;
  perform extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS','15000');
  select * into response from extensions.http_get('https://raw.githubusercontent.com/lis-isa-go/Sveko/main/vocab-review-catalog.json');
  if response.status <> 200 then raise exception 'Catalog HTTP %',response.status; end if;
  catalog:=response.content::jsonb;
  if catalog->>'schema' is distinct from '1' or jsonb_typeof(catalog->'terms') is distinct from 'object' or jsonb_typeof(catalog->'editorial') is distinct from 'object' or length(coalesce(catalog->>'revision',''))<>64 then raise exception 'Invalid catalog'; end if;
  latest_rev:=catalog->>'revision';
  -- Read both profiles' synchronized reading lists. Never export private terms or progress.
  insert into public.sveko_vocabulary_requests(user_id,term,context)
  select distinct p.user_id, trim(w->>'base'), 'Añadida desde Libros'
  from public.sveko_progress p
  cross join lateral jsonb_each(case when jsonb_typeof(p.progress->'settings'->'readPS')='object' then p.progress->'settings'->'readPS' else '{}'::jsonb end) r
  cross join lateral jsonb_array_elements(case when jsonb_typeof(r.value->'words')='array' then r.value->'words' else '[]'::jsonb end) w
  where char_length(trim(w->>'base')) between 1 and 200
    and not (catalog->'terms' ? lower(trim(w->>'base')))
    and not exists(select 1 from public.sveko_vocabulary_requests q where q.user_id=p.user_id and lower(trim(q.term))=lower(trim(w->>'base')))
  on conflict do nothing;
  get diagnostics book_count=row_count;
  -- Only explicit editorial decisions with no extra context can close requests.
  update public.sveko_vocabulary_requests q set resolved_at=now(),
    resolution='Incorporada: '||(catalog->'editorial'->lower(trim(q.term))->>'target')||'. Ficha propia; contraste externo pendiente.'
  where q.resolved_at is null and trim(q.context)=''
    and catalog->'editorial'->lower(trim(q.term))->>'status'='incorporated';
  get diagnostics done_count=row_count;
  update public.sveko_vocabulary_requests q set resolution=case
    when catalog->'editorial'->lower(trim(q.term))->>'status'='incomplete' then 'Ficha incorporada; formas pendientes de comprobar.'
    when catalog->'terms' ? lower(trim(q.term)) then 'Coincidencia en el banco; pendiente de revisión de significado, formas y contexto.'
    else 'Pendiente de incorporar y revisar.' end
  where q.resolved_at is null and (q.resolution is null or q.resolution like 'Coincidencia en el banco%' or q.resolution like 'Pendiente de incorporar%' or q.resolution like 'Ficha incorporada; formas pendientes%');
  select count(*) into after_count from public.sveko_vocabulary_requests where resolved_at is null;
  insert into sveko_maintenance.vocabulary_runs(revision,status,pending_before,resolved,pending_after,books_queued)
    values(latest_rev,'ok',before_count,done_count,after_count,book_count);
exception when others then
  insert into sveko_maintenance.vocabulary_runs(revision,status,note) values(latest_rev,'error',left(sqlerrm,500));
end $$;
revoke all on function sveko_maintenance.review_vocabulary() from public, anon, authenticated;
select cron.schedule('sveko-vocabulary-review','*/15 * * * *','select sveko_maintenance.review_vocabulary()');
