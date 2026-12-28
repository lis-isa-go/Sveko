create table if not exists sveko_maintenance.source_checks(
  id bigint generated always as identity primary key,
  ran_at timestamptz not null default now(), revision text, request_fingerprint text,
  status text not null, checked integer, matched integer, note text
);
alter table sveko_maintenance.source_checks enable row level security;
create table if not exists sveko_maintenance.request_source_matches(
  request_id uuid primary key references public.sveko_vocabulary_requests(id) on delete cascade,
  checked_at timestamptz not null default now(),
  candidate_lemmas text[] not null default '{}', source text not null default 'UniMorph Swedish / English Wiktionary (CC BY-SA 3.0)'
);
alter table sveko_maintenance.request_source_matches enable row level security;
revoke all on all tables in schema sveko_maintenance from public, anon, authenticated;
create or replace function sveko_maintenance.check_open_dictionary()
returns void language plpgsql security invoker set search_path=pg_catalog,public,extensions as $$
declare response extensions.http_response; rev text; fingerprint text; n integer; hits integer;
begin
  if not pg_try_advisory_xact_lock(726021229) then return; end if;
  select revision into rev from sveko_maintenance.vocabulary_runs where status='ok' order by id desc limit 1;
  select md5(coalesce(string_agg(id::text||':'||term,',' order by id),'')) into fingerprint from public.sveko_vocabulary_requests;
  if exists(select 1 from sveko_maintenance.source_checks where status='ok' and revision is not distinct from rev and request_fingerprint=fingerprint and ran_at>now()-interval '1 day') then return; end if;
  perform extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS','15000');
  select * into response from extensions.http_get('https://raw.githubusercontent.com/unimorph/swe/master/swe');
  if response.status<>200 or length(coalesce(response.content,''))<100000 then raise exception 'Open dictionary unavailable or invalid';end if;
  -- Download the public dataset once. Match private terms inside the database only.
  with lines as materialized (
    select lower(split_part(line,E'\t',1)) lemma,lower(split_part(line,E'\t',2)) form
    from regexp_split_to_table(response.content,E'\n') line
    where split_part(line,E'\t',3)<>''
  ), matches as (
    select q.id,coalesce(array_agg(distinct l.lemma order by l.lemma) filter(where l.lemma is not null),'{}'::text[]) lemmas
    from public.sveko_vocabulary_requests q left join lines l on l.lemma=lower(trim(q.term)) or l.form=lower(trim(q.term))
    group by q.id
  )
  insert into sveko_maintenance.request_source_matches(request_id,candidate_lemmas)
  select id,lemmas from matches on conflict(request_id) do update set candidate_lemmas=excluded.candidate_lemmas,checked_at=now();
  select count(*),count(*) filter(where cardinality(candidate_lemmas)>0) into n,hits from sveko_maintenance.request_source_matches;
  insert into sveko_maintenance.source_checks(revision,request_fingerprint,status,checked,matched) values(rev,fingerprint,'ok',n,hits);
exception when others then
  insert into sveko_maintenance.source_checks(revision,request_fingerprint,status,note) values(rev,fingerprint,'error',left(sqlerrm,500));
end $$;
revoke all on function sveko_maintenance.check_open_dictionary() from public,anon,authenticated;
select cron.schedule('sveko-open-dictionary-review','*/15 * * * *','select sveko_maintenance.check_open_dictionary()');
