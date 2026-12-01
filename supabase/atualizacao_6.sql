-- =====================================================================
--  ATUALIZAÇÃO 6 — Bloqueio por atraso, confirmação de leitura dos avisos e dados pessoais (CPF)
-- =====================================================================

-- ---------- Bloqueio do app do aluno por mensalidade atrasada ----------
alter table public.config add column if not exists bloqueio_atraso boolean not null default false;

-- Prazo de pagamento: o dia do vencimento do mês. Quem entrou depois do vencimento tem 5 dias.
create or replace function public.prazo_mensalidade(p_comp date, p_criado timestamptz, p_dia int) returns date
language sql stable set search_path = public as $$
  select case when (p_criado at time zone 'America/Belem')::date > v then (p_criado at time zone 'America/Belem')::date + 5 else v end
  from (select make_date(extract(year from p_comp)::int, extract(month from p_comp)::int,
          least(coalesce(p_dia, 10), extract(day from (date_trunc('month', p_comp) + interval '1 month - 1 day'))::int)) as v) x $$;

-- Bloqueado = academia usa o bloqueio e existe mensalidade não paga com o prazo vencido.
-- Só destrava quando o professor confirma o pagamento.
create or replace function public.aluno_bloqueado(p_aluno uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select c.bloqueio_atraso from alunos a join config c on c.modalidade = a.modalidade where a.id = p_aluno), false)
     and exists(select 1 from mensalidades m join alunos a on a.id = m.aluno_id join config c on c.modalidade = a.modalidade
                where m.aluno_id = p_aluno and m.status = 'pendente'
                  and public.prazo_mensalidade(m.competencia, m.criado_em, c.dia_vencimento) < (now() at time zone 'America/Belem')::date) $$;

create or replace function public.situacao_aluno(p_aluno uuid) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('bloqueado', public.aluno_bloqueado(a.id), 'bloqueio_ativo', c.bloqueio_atraso)
  from alunos a join config c on c.modalidade = a.modalidade
  where a.id = p_aluno and (a.user_id = auth.uid() or public.is_staff(a.modalidade)) $$;

-- check-in não vale para quem está bloqueado
create or replace function public.fazer_checkin(p_aluno uuid, p_vai boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_mod text; v_dia date := (now() at time zone 'America/Belem')::date;
begin
  select modalidade into v_mod from alunos where id = p_aluno and user_id = auth.uid() and status = 'ativo';
  if v_mod is null then raise exception 'Não permitido'; end if;
  if public.aluno_bloqueado(p_aluno) then raise exception 'App bloqueado: regularize a mensalidade'; end if;
  insert into checkins(aluno_id, data, modalidade, vai) values (p_aluno, v_dia, v_mod, p_vai)
  on conflict (aluno_id, data) do update set vai = excluded.vai, atualizado_em = now();
end $$;

-- ---------- Confirmação de leitura dos avisos ----------
create table if not exists public.avisos_lidos (
  aviso_id bigint not null references public.avisos(id) on delete cascade,
  aluno_id uuid   not null references public.alunos(id) on delete cascade,
  lido_em  timestamptz not null default now(),
  primary key (aviso_id, aluno_id)
);
alter table public.avisos_lidos enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'avisos_lidos' and policyname = 'al_lidos_sel') then
    create policy al_lidos_sel on public.avisos_lidos for select using (
      public.owns_aluno(aluno_id) or exists(select 1 from avisos v where v.id = aviso_id and public.is_staff(v.modalidade)));
  end if;
end $$;

create or replace function public.marcar_aviso_lido(p_aviso bigint, p_aluno uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists(select 1 from alunos a join avisos v on v.modalidade = a.modalidade
                where a.id = p_aluno and a.user_id = auth.uid() and v.id = p_aviso) then
    raise exception 'Não permitido';
  end if;
  insert into avisos_lidos(aviso_id, aluno_id) values (p_aviso, p_aluno) on conflict do nothing;
end $$;

-- ---------- Dados pessoais: CPF fica separado (só o aluno/responsável e o professor responsável veem) ----------
create table if not exists public.alunos_privado (
  aluno_id      uuid primary key references public.alunos(id) on delete cascade,
  cpf           text,
  resp_cpf      text,
  atualizado_em timestamptz not null default now()
);
alter table public.alunos_privado enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'alunos_privado' and policyname = 'ap_sel') then
    create policy ap_sel on public.alunos_privado for select using (
      public.owns_aluno(aluno_id) or exists(select 1 from alunos a where a.id = aluno_id and public.is_resp(a.modalidade)));
  end if;
end $$;

-- O próprio aluno (ou responsável) e o professor responsável podem corrigir os dados
create or replace function public.salvar_dados(p_aluno uuid, p_nome text, p_nascimento date, p_telefone text, p_cpf text,
  p_resp_nome text default null, p_resp_telefone text default null, p_resp_cpf text default null) returns void
language plpgsql security definer set search_path = public as $$
declare v_mod text; v_cpf text := nullif(regexp_replace(coalesce(p_cpf, ''), '\D', '', 'g'), '');
        v_rcpf text := nullif(regexp_replace(coalesce(p_resp_cpf, ''), '\D', '', 'g'), '');
begin
  select modalidade into v_mod from alunos where id = p_aluno and (user_id = auth.uid() or public.is_resp(modalidade));
  if v_mod is null then raise exception 'Não permitido'; end if;
  if coalesce(trim(p_nome), '') = '' or p_nascimento is null then raise exception 'Preencha nome e data de nascimento'; end if;
  if v_cpf is not null and length(v_cpf) <> 11 then raise exception 'CPF inválido'; end if;
  if v_rcpf is not null and length(v_rcpf) <> 11 then raise exception 'CPF do responsável inválido'; end if;
  update alunos set nome = trim(p_nome), nascimento = p_nascimento, telefone = nullif(trim(coalesce(p_telefone, '')), ''),
         resp_nome = nullif(trim(coalesce(p_resp_nome, '')), ''), resp_telefone = nullif(trim(coalesce(p_resp_telefone, '')), '')
  where id = p_aluno;
  insert into alunos_privado(aluno_id, cpf, resp_cpf) values (p_aluno, v_cpf, v_rcpf)
  on conflict (aluno_id) do update set cpf = excluded.cpf, resp_cpf = excluded.resp_cpf, atualizado_em = now();
end $$;

-- ---------- Permissões ----------
revoke execute on function public.prazo_mensalidade(date, timestamptz, int) from anon, public;
revoke execute on function public.aluno_bloqueado(uuid) from anon, public, authenticated;
revoke execute on function public.situacao_aluno(uuid) from anon, public;
revoke execute on function public.marcar_aviso_lido(bigint, uuid) from anon, public;
revoke execute on function public.salvar_dados(uuid, text, date, text, text, text, text, text) from anon, public;
grant execute on function public.prazo_mensalidade(date, timestamptz, int), public.situacao_aluno(uuid),
  public.marcar_aviso_lido(bigint, uuid), public.salvar_dados(uuid, text, date, text, text, text, text, text) to authenticated;
