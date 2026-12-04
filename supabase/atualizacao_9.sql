-- =====================================================================
--  ATUALIZAÇÃO 9 — Turmas e horários (check-in no horário da turma)
--  • Cada professor responsável cadastra as turmas: nome, dias, começo e fim, ativa/pausada.
--  • Cada aluno fica numa turma (alunos.turma_id). Se o professor tiver só uma turma
--    ativa, quem está sem turma fica nela automaticamente.
--  • Check-in só no dia de treino da turma do aluno e até 1 hora antes do começo.
--  • Professor sem nenhuma turma cadastrada: o check-in continua como antes.
-- =====================================================================
create table if not exists public.turmas (
  id bigint generated always as identity primary key,
  modalidade text not null check (modalidade in ('judo','jj','jj2')),
  nome text not null check (length(btrim(nome)) between 1 and 40),
  dias smallint[] not null check (cardinality(dias) between 1 and 7 and dias <@ array[0,1,2,3,4,5,6]::smallint[]),  -- 0 = domingo ... 6 = sábado
  inicio time not null,
  fim time not null,
  ativa boolean not null default true,
  criado_em timestamptz not null default now(),
  check (fim > inicio)
);
create index if not exists turmas_mod_idx on public.turmas(modalidade);
alter table public.turmas enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='turmas' and policyname='tur_sel') then
    create policy tur_sel on public.turmas for select to authenticated using (public.is_aluno(modalidade) or public.is_staff(modalidade));
    create policy tur_ins on public.turmas for insert to authenticated with check (public.is_resp(modalidade));
    create policy tur_upd on public.turmas for update to authenticated using (public.is_resp(modalidade)) with check (public.is_resp(modalidade));
    create policy tur_del on public.turmas for delete to authenticated using (public.is_resp(modalidade));
  end if;
end $$;
grant select, insert, update, delete on public.turmas to authenticated;

alter table public.alunos   add column if not exists turma_id bigint references public.turmas(id) on delete set null;
alter table public.checkins add column if not exists turma_id bigint references public.turmas(id) on delete set null;

-- Turma do aluno: a escolhida, ou a única turma ativa do professor
create or replace function public.turma_efetiva(p_aluno uuid) returns bigint
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select a.turma_id from alunos a where a.id = p_aluno),
    (select min(t.id) from turmas t join alunos a on a.modalidade = t.modalidade
      where a.id = p_aluno and t.ativa having count(*) = 1))
$$;
revoke execute on function public.turma_efetiva(uuid) from public, anon;
grant execute on function public.turma_efetiva(uuid) to authenticated;

-- Aluno sem turma (professor com mais de uma turma) escolhe a dele uma vez; depois só o professor muda
create or replace function public.escolher_turma(p_aluno uuid, p_turma bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_mod text;
begin
  select modalidade into v_mod from alunos where id = p_aluno and user_id = auth.uid() and status = 'ativo' and turma_id is null;
  if v_mod is null then raise exception 'Não permitido. Peça ao professor para mudar sua turma.'; end if;
  if not exists (select 1 from turmas where id = p_turma and modalidade = v_mod and ativa) then raise exception 'Turma inválida.'; end if;
  update alunos set turma_id = p_turma where id = p_aluno;
end $$;
revoke execute on function public.escolher_turma(uuid, bigint) from public, anon;
grant execute on function public.escolher_turma(uuid, bigint) to authenticated;

-- Check-in: só no dia de treino da turma e até 1 hora antes do começo (horário de Belém)
create or replace function public.fazer_checkin(p_aluno uuid, p_vai boolean) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_mod text; v_turma bigint; t record;
  v_agora timestamp := now() at time zone 'America/Belem';
  v_dia date := (now() at time zone 'America/Belem')::date;
begin
  select modalidade into v_mod from alunos where id = p_aluno and user_id = auth.uid() and status = 'ativo';
  if v_mod is null then raise exception 'Não permitido'; end if;
  if public.aluno_bloqueado(p_aluno) then raise exception 'App bloqueado: regularize a mensalidade'; end if;
  if exists (select 1 from turmas where modalidade = v_mod) then
    v_turma := public.turma_efetiva(p_aluno);
    if v_turma is null then raise exception 'Escolha sua turma primeiro.'; end if;
    select * into t from turmas where id = v_turma;
    if not t.ativa or not (extract(dow from v_dia)::smallint = any(t.dias)) then raise exception 'Hoje não tem treino da sua turma.'; end if;
    if v_agora > (v_dia + t.inicio) - interval '1 hour' then
      raise exception 'O check-in de hoje já encerrou (vai até 1 hora antes do treino).';
    end if;
  end if;
  insert into checkins(aluno_id, data, modalidade, vai, turma_id) values (p_aluno, v_dia, v_mod, p_vai, v_turma)
  on conflict (aluno_id, data) do update set vai = excluded.vai, turma_id = excluded.turma_id, atualizado_em = now();
end $$;

-- Quantos confirmaram hoje na turma
create or replace function public.checkins_turma_hoje(p_turma bigint) returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from checkins c join turmas t on t.id = p_turma
  where c.turma_id = p_turma and c.vai and c.data = (now() at time zone 'America/Belem')::date and public.is_member(t.modalidade)
$$;
revoke execute on function public.checkins_turma_hoje(bigint) from public, anon;
grant execute on function public.checkins_turma_hoje(bigint) to authenticated;
