-- =====================================================================
--  ATUALIZAÇÃO 11 — Prazo de 15 dias para aceitar o contrato
--  • Quando o professor muda o texto do contrato, os alunos têm 15 dias para aceitar.
--    Aluno novo tem 15 dias a partir da entrada (aprovação).
--  • Passou o prazo sem aceitar: o app do aluno fica só com a tela do contrato.
-- =====================================================================
alter table public.config add column if not exists contrato_atualizado_em timestamptz not null default now();

create or replace function public.tg_config() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.contrato_texto is distinct from old.contrato_texto then
    new.contrato_versao := old.contrato_versao + 1;
    new.contrato_atualizado_em := now();
  end if;
  return new;
end $$;

-- Até quando o aluno pode aceitar a versão atual
create or replace function public.contrato_prazo(p_aluno uuid) returns timestamptz
language sql stable security definer set search_path = public as $$
  select greatest(c.contrato_atualizado_em, a.criado_em, coalesce(a.aluno_desde::timestamptz, a.criado_em)) + interval '15 days'
  from alunos a join config c on c.modalidade = a.modalidade where a.id = p_aluno
$$;

-- Aluno ativo que não aceitou a versão atual e já passou do prazo
create or replace function public.contrato_bloqueado(p_aluno uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((
    select (a.contrato_aceito_em is null or a.contrato_versao is distinct from c.contrato_versao)
           and now() > public.contrato_prazo(a.id)
    from alunos a join config c on c.modalidade = a.modalidade
    where a.id = p_aluno and a.status = 'ativo'), false)
$$;
revoke execute on function public.contrato_prazo(uuid) from public, anon;
revoke execute on function public.contrato_bloqueado(uuid) from public, anon;
grant execute on function public.contrato_prazo(uuid) to authenticated;
grant execute on function public.contrato_bloqueado(uuid) to authenticated;

create or replace function public.situacao_aluno(p_aluno uuid) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('bloqueado', public.aluno_bloqueado(a.id), 'bloqueio_ativo', c.bloqueio_atraso,
                           'contrato_bloqueado', public.contrato_bloqueado(a.id), 'contrato_prazo', public.contrato_prazo(a.id))
  from alunos a join config c on c.modalidade = a.modalidade
  where a.id = p_aluno and (a.user_id = auth.uid() or public.is_staff(a.modalidade))
$$;

-- Check-in também respeita o bloqueio do contrato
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
  if public.contrato_bloqueado(p_aluno) then raise exception 'Aceite o contrato para continuar usando o app.'; end if;
  if public.aluno_bloqueado(p_aluno) then raise exception 'App bloqueado: regularize a mensalidade'; end if;
  if exists (select 1 from turmas where modalidade = v_mod) then
    if v_turma is null then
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
