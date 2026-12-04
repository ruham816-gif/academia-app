-- =====================================================================
--  ATUALIZAÇÃO 10 — Horário diferente em cada dia + aluno em mais de uma turma
--  • turmas.horarios: horário de cada dia, ex.: {"1":{"i":"20:15","f":"21:30"},"5":{"i":"19:30","f":"20:30"}}
--    (dia sem entrada usa inicio/fim da turma)
--  • aluno_turmas: o aluno pode estar em várias turmas (só o professor responsável define;
--    o aluno sem turma escolhe uma vez)
--  • Check-in por turma: quem tem dois treinos no mesmo dia confirma cada um
-- =====================================================================
alter table public.turmas add column if not exists horarios jsonb not null default '{}'::jsonb;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'turmas_horarios_obj') then
    alter table public.turmas add constraint turmas_horarios_obj check (jsonb_typeof(horarios) = 'object');
  end if;
end $$;

-- horário de começo da turma num dia da semana (0 = domingo)
create or replace function public.inicio_no_dia(t public.turmas, p_dow int) returns time
language sql immutable as $$ select coalesce((t.horarios -> p_dow::text ->> 'i')::time, t.inicio) $$;

create table if not exists public.aluno_turmas (
  aluno_id uuid not null references public.alunos(id) on delete cascade,
  turma_id bigint not null references public.turmas(id) on delete cascade,
  primary key (aluno_id, turma_id)
);
alter table public.aluno_turmas enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='aluno_turmas' and policyname='at_sel') then
    create policy at_sel on public.aluno_turmas for select to authenticated
      using (public.owns_aluno(aluno_id) or exists (select 1 from public.turmas t where t.id = turma_id and public.is_staff(t.modalidade)));
  end if;
end $$;
grant select on public.aluno_turmas to authenticated;  -- mudanças só pelas funções abaixo

insert into public.aluno_turmas (aluno_id, turma_id)
select id, turma_id from public.alunos where turma_id is not null
on conflict do nothing;

-- Turmas do aluno: as escolhidas; se não tiver nenhuma e o professor tiver só uma turma ativa, essa
create or replace function public.turmas_do_aluno(p_aluno uuid) returns setof bigint
language sql stable security definer set search_path = public as $$
  select turma_id from aluno_turmas where aluno_id = p_aluno
  union all
  select x from (
    select (select min(t.id) from turmas t join alunos a on a.modalidade = t.modalidade
             where a.id = p_aluno and t.ativa having count(*) = 1) as x
  ) s where x is not null and not exists (select 1 from aluno_turmas where aluno_id = p_aluno)
$$;
revoke execute on function public.turmas_do_aluno(uuid) from public, anon;
grant execute on function public.turmas_do_aluno(uuid) to authenticated;

create or replace function public.turma_efetiva(p_aluno uuid) returns bigint
language sql stable security definer set search_path = public as $$
  select min(x) from public.turmas_do_aluno(p_aluno) x
$$;

-- Professor responsável define as turmas do aluno (uma ou várias)
create or replace function public.definir_turmas(p_aluno uuid, p_turmas bigint[]) returns void
language plpgsql security definer set search_path = public as $$
declare v_mod text;
begin
  select modalidade into v_mod from alunos where id = p_aluno;
  if v_mod is null or not public.is_resp(v_mod) then raise exception 'Só o professor responsável pode mudar a turma.'; end if;
  if exists (select 1 from unnest(coalesce(p_turmas, '{}')) x where not exists (select 1 from turmas t where t.id = x and t.modalidade = v_mod)) then
    raise exception 'Turma inválida.';
  end if;
  delete from aluno_turmas where aluno_id = p_aluno;
  insert into aluno_turmas (aluno_id, turma_id) select p_aluno, x from unnest(coalesce(p_turmas, '{}')) x on conflict do nothing;
  update alunos set turma_id = (select min(x) from unnest(coalesce(p_turmas, '{}')) x) where id = p_aluno;
end $$;
revoke execute on function public.definir_turmas(uuid, bigint[]) from public, anon;
grant execute on function public.definir_turmas(uuid, bigint[]) to authenticated;

-- Aluno sem turma escolhe uma vez (o professor pode acrescentar outras depois)
create or replace function public.escolher_turma(p_aluno uuid, p_turma bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_mod text;
begin
  select modalidade into v_mod from alunos a where a.id = p_aluno and a.user_id = auth.uid() and a.status = 'ativo'
    and not exists (select 1 from aluno_turmas x where x.aluno_id = a.id);
  if v_mod is null then raise exception 'Não permitido. Peça ao professor para mudar sua turma.'; end if;
  if not exists (select 1 from turmas where id = p_turma and modalidade = v_mod and ativa) then raise exception 'Turma inválida.'; end if;
  insert into aluno_turmas (aluno_id, turma_id) values (p_aluno, p_turma) on conflict do nothing;
  update alunos set turma_id = p_turma where id = p_aluno;
end $$;

-- Check-in por turma: um por turma por dia
create unique index if not exists checkins_aluno_dia_turma on public.checkins (aluno_id, data, (coalesce(turma_id, 0)));
do $$ declare c text; begin
  select conname into c from pg_constraint where conrelid = 'public.checkins'::regclass and contype = 'p';
  if c is not null then execute format('alter table public.checkins drop constraint %I', c); end if;
end $$;

do $$ begin
  if exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
             where n.nspname = 'public' and p.proname = 'fazer_checkin' and pg_get_function_identity_arguments(p.oid) = 'p_aluno uuid, p_vai boolean') then
    execute 'drop function public.fazer_checkin(uuid, boolean)';
  end if;
end $$;

create or replace function public.fazer_checkin(p_aluno uuid, p_vai boolean, p_turma bigint default null) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_mod text; v_turma bigint := p_turma; t public.turmas; n int;
  v_agora timestamp := now() at time zone 'America/Belem';
  v_dia date := (now() at time zone 'America/Belem')::date;
  v_dow int := extract(dow from (now() at time zone 'America/Belem')::date)::int;
begin
  select modalidade into v_mod from alunos where id = p_aluno and user_id = auth.uid() and status = 'ativo';
  if v_mod is null then raise exception 'Não permitido'; end if;
  if public.aluno_bloqueado(p_aluno) then raise exception 'App bloqueado: regularize a mensalidade'; end if;
  if exists (select 1 from turmas where modalidade = v_mod) then
    if v_turma is null then  -- sem turma informada: só vale se o aluno tiver um treino hoje
      select count(*), min(tt.id) into n, v_turma from turmas tt
       where tt.id in (select public.turmas_do_aluno(p_aluno)) and tt.ativa and v_dow::smallint = any(tt.dias);
      if n = 0 then
        if not exists (select 1 from public.turmas_do_aluno(p_aluno)) then raise exception 'Escolha sua turma primeiro.'; end if;
        raise exception 'Hoje não tem treino da sua turma.';
      end if;
      if n > 1 then raise exception 'Escolha em qual treino de hoje você vai.'; end if;
    elsif v_turma not in (select public.turmas_do_aluno(p_aluno)) then
      raise exception 'Você não está nessa turma.';
    end if;
    select * into t from turmas where id = v_turma;
    if not t.ativa or not (v_dow::smallint = any(t.dias)) then raise exception 'Hoje não tem treino dessa turma.'; end if;
    if v_agora > (v_dia + public.inicio_no_dia(t, v_dow)) - interval '1 hour' then
      raise exception 'O check-in de hoje já encerrou (vai até 1 hora antes do treino).';
    end if;
  else
    v_turma := null;
  end if;
  insert into checkins(aluno_id, data, modalidade, vai, turma_id) values (p_aluno, v_dia, v_mod, p_vai, v_turma)
  on conflict (aluno_id, data, (coalesce(turma_id, 0))) do update set vai = excluded.vai, atualizado_em = now();
end $$;
revoke execute on function public.fazer_checkin(uuid, boolean, bigint) from public, anon;
grant execute on function public.fazer_checkin(uuid, boolean, bigint) to authenticated;
