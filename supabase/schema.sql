-- =====================================================================
--  APP JIU-JITSU E JUDÔ — BANCO DE DADOS (Supabase)
--  Cole tudo no SQL Editor do Supabase e toque em RUN.
--  Pode rodar mais de uma vez sem problema.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- TABELAS
-- ---------------------------------------------------------------------
create table if not exists public.config (
  modalidade      text primary key check (modalidade in ('judo','jj','jj2')),
  preco           numeric(10,2) not null default 0,
  dia_vencimento  int not null default 10 check (dia_vencimento between 1 and 28),
  contrato_texto  text not null default '',
  contrato_versao int not null default 1
);

create table if not exists public.perfis (
  id        uuid primary key references auth.users(id) on delete cascade,
  nome      text not null default '',
  email     text,
  criado_em timestamptz not null default now()
);

create table if not exists public.papeis (
  user_id    uuid not null references auth.users(id) on delete cascade,
  modalidade text not null check (modalidade in ('judo','jj','jj2')),
  papel      text not null check (papel in ('resp','aux')),
  nome       text,
  primary key (user_id, modalidade)
);

create table if not exists public.convites_staff (
  email      text not null,
  modalidade text not null check (modalidade in ('judo','jj','jj2')),
  papel      text not null check (papel in ('resp','aux')),
  nome       text,
  criado_em  timestamptz not null default now(),
  primary key (email, modalidade)
);

create table if not exists public.alunos (
  id                  uuid primary key default gen_random_uuid(),
  modalidade          text not null check (modalidade in ('judo','jj','jj2')),
  user_id             uuid references auth.users(id) on delete set null,
  email_acesso        text,
  nome                text not null,
  nascimento          date,
  telefone            text,
  resp_nome           text,
  resp_parentesco     text,
  resp_telefone       text,
  acesso              text not null default 'aluno' check (acesso in ('aluno','responsavel')),
  faixa               int not null default 0 check (faixa between 0 and 12),
  grau                int not null default 0 check (grau between 0 and 4),
  status              text not null default 'pendente' check (status in ('pendente','ativo','inativo','recusado')),
  contrato_aceito_em  timestamptz,
  contrato_aceito_por text,
  contrato_versao     int,
  aluno_desde         date,
  criado_em           timestamptz not null default now()
);
create index if not exists alunos_mod_status on public.alunos(modalidade, status);
create index if not exists alunos_user on public.alunos(user_id);

create table if not exists public.graduacoes (
  id             bigserial primary key,
  aluno_id       uuid not null references public.alunos(id) on delete cascade,
  modalidade     text not null,
  faixa          int not null,
  grau           int not null default 0,
  data           date not null default current_date,
  registrado_por uuid
);

create table if not exists public.presencas (
  aluno_id       uuid not null references public.alunos(id) on delete cascade,
  data           date not null,
  modalidade     text not null check (modalidade in ('judo','jj','jj2')),
  registrado_por uuid default auth.uid(),
  primary key (aluno_id, data)
);
create index if not exists presencas_mod_data on public.presencas(modalidade, data);

create table if not exists public.competicoes (
  id             uuid primary key default gen_random_uuid(),
  aluno_id       uuid not null references public.alunos(id) on delete cascade,
  modalidade     text not null check (modalidade in ('judo','jj','jj2')),
  evento         text not null,
  data           date not null,
  categoria      text,
  colocacao      int not null check (colocacao between 0 and 3), -- 1 ouro, 2 prata, 3 bronze, 0 participação
  status         text not null default 'pendente' check (status in ('pendente','confirmado')),
  enviado_por    uuid default auth.uid(),
  confirmado_por uuid,
  criado_em      timestamptz not null default now()
);
create index if not exists comp_mod_data on public.competicoes(modalidade, data);

create table if not exists public.avisos (
  id         bigserial primary key,
  modalidade text not null check (modalidade in ('judo','jj','jj2')),
  texto      text not null,
  autor_nome text,
  autor_id   uuid default auth.uid(),
  criado_em  timestamptz not null default now()
);

create table if not exists public.feed (
  id         bigserial primary key,
  modalidade text not null check (modalidade in ('judo','jj','jj2')),
  foto_path  text not null,
  legenda    text,
  autor_nome text,
  autor_id   uuid default auth.uid(),
  criado_em  timestamptz not null default now()
);

create table if not exists public.mensalidades (
  id             bigserial primary key,
  aluno_id       uuid not null references public.alunos(id) on delete cascade,
  modalidade     text not null check (modalidade in ('judo','jj','jj2')),
  competencia    date not null,          -- sempre o dia 1 do mês
  valor          numeric(10,2) not null,
  status         text not null default 'pendente' check (status in ('pendente','pago')),
  metodo         text check (metodo in ('Cartão','Pix','Espécie')),
  pago_em        timestamptz,
  registrado_por uuid,
  criado_em      timestamptz not null default now(),
  unique (aluno_id, competencia)
);

create table if not exists public.pagamentos_online (
  id                  bigserial primary key,
  order_nsu           text unique not null,
  mensalidade_id      bigint references public.mensalidades(id) on delete cascade,
  aluno_id            uuid references public.alunos(id) on delete cascade,
  modalidade          text not null,
  url                 text,
  valor_centavos      int,
  status              text not null default 'aberto',
  capture_method      text,
  valor_pago_centavos int,
  parcelas            int,
  transaction_nsu     text,
  slug                text,
  receipt_url         text,
  criado_por          uuid,
  criado_em           timestamptz not null default now(),
  pago_em             timestamptz
);
alter table public.config add column if not exists infinitepay_handle text;

-- ---------------------------------------------------------------------
-- FUNÇÕES DE PERMISSÃO
-- ---------------------------------------------------------------------
create or replace function public.is_staff(m text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from papeis where user_id = auth.uid() and modalidade = m) $$;

create or replace function public.is_resp(m text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from papeis where user_id = auth.uid() and modalidade = m and papel = 'resp') $$;

create or replace function public.is_aluno(m text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from alunos where user_id = auth.uid() and modalidade = m and status = 'ativo') $$;

create or replace function public.is_member(m text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_staff(m) or public.is_aluno(m) $$;

create or replace function public.owns_aluno(a uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from alunos where id = a and user_id = auth.uid()) $$;

-- ---------------------------------------------------------------------
-- GATILHOS (automações)
-- ---------------------------------------------------------------------
-- Novo usuário: cria perfil, aplica convites de professor e liga matrículas pelo e-mail
create or replace function public.tg_novo_usuario() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into perfis(id, nome, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome',''), lower(new.email))
  on conflict (id) do nothing;

  insert into papeis(user_id, modalidade, papel, nome)
  select new.id, c.modalidade, c.papel, coalesce(c.nome, new.raw_user_meta_data->>'nome')
  from convites_staff c where lower(c.email) = lower(new.email)
  on conflict (user_id, modalidade) do update set papel = excluded.papel, nome = excluded.nome
    where papeis.papel <> 'resp';
  delete from convites_staff where lower(email) = lower(new.email);  -- convite usado

  perform set_config('app.vinculando', 'sim', true);
  update alunos set user_id = new.id
  where lower(email_acesso) = lower(new.email) and user_id is null;
  perform set_config('app.vinculando', '', true);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.tg_novo_usuario();

-- Convite de professor: se a pessoa já tem conta, recebe o acesso na hora
create or replace function public.tg_convite() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.email := lower(trim(new.email));
  if exists(select 1 from auth.users u where lower(u.email) = new.email) then
    insert into papeis(user_id, modalidade, papel, nome)
    select u.id, new.modalidade, new.papel, new.nome from auth.users u where lower(u.email) = new.email
    on conflict (user_id, modalidade) do update set papel = excluded.papel, nome = excluded.nome
      where papeis.papel <> 'resp';
    return null;  -- a pessoa já tem conta: acesso liberado na hora, convite não precisa ficar guardado
  end if;
  return new;
end $$;
drop trigger if exists convite_ins on public.convites_staff;
create trigger convite_ins before insert on public.convites_staff
  for each row execute function public.tg_convite();

-- Aluno: liga a conta pelo e-mail de acesso e marca data de entrada
create or replace function public.tg_alunos_before() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.email_acesso is not null then new.email_acesso := nullif(lower(trim(new.email_acesso)), ''); end if;
  if coalesce(current_setting('app.vinculando', true), '') = 'sim' then
    null;  -- vínculo automático feito pelo sistema
  elsif tg_op = 'UPDATE' and new.email_acesso is not distinct from old.email_acesso then
    new.user_id := old.user_id;  -- a conta só muda trocando o e-mail de acesso
  elsif new.email_acesso is null then
    if tg_op = 'UPDATE' then new.user_id := null; end if;
  else
    new.user_id := coalesce((select id from auth.users where lower(email) = new.email_acesso limit 1),
                            case when tg_op = 'INSERT' then new.user_id end);
  end if;
  if new.status = 'ativo' and new.aluno_desde is null then new.aluno_desde := current_date; end if;
  return new;
end $$;
drop trigger if exists alunos_before on public.alunos;
create trigger alunos_before before insert or update on public.alunos
  for each row execute function public.tg_alunos_before();

-- Aluno: toda mudança de faixa/grau entra no histórico de graduações
create or replace function public.tg_alunos_after() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' or new.faixa <> old.faixa or new.grau <> old.grau then
    insert into graduacoes(aluno_id, modalidade, faixa, grau, registrado_por)
    values (new.id, new.modalidade, new.faixa, new.grau, auth.uid());
  end if;
  return null;
end $$;
drop trigger if exists alunos_after on public.alunos;
create trigger alunos_after after insert or update on public.alunos
  for each row execute function public.tg_alunos_after();

-- Contrato: se o texto mudar, sobe a versão (alunos precisam aceitar de novo)
create or replace function public.tg_config() returns trigger
language plpgsql as $$
begin
  if new.contrato_texto is distinct from old.contrato_texto then
    new.contrato_versao := old.contrato_versao + 1;
  end if;
  return new;
end $$;
drop trigger if exists config_upd on public.config;
create trigger config_upd before update on public.config
  for each row execute function public.tg_config();

-- ---------------------------------------------------------------------
-- FUNÇÕES CHAMADAS PELO APP
-- ---------------------------------------------------------------------
create or replace function public.solicitar_matricula(
  p_mod text, p_nome text, p_nascimento date, p_telefone text,
  p_resp_nome text default null, p_resp_parentesco text default null, p_resp_telefone text default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_email text; v_ver int; v_menor boolean;
begin
  if auth.uid() is null then raise exception 'Faça login primeiro'; end if;
  if p_mod not in ('judo','jj','jj2') then raise exception 'Modalidade inválida'; end if;
  if coalesce(trim(p_nome),'') = '' or p_nascimento is null then raise exception 'Preencha nome e nascimento'; end if;
  select email into v_email from auth.users where id = auth.uid();
  select contrato_versao into v_ver from config where modalidade = p_mod;
  v_menor := p_nascimento > (current_date - interval '18 years');
  if v_menor and coalesce(trim(p_resp_nome),'') = '' then raise exception 'Informe o responsável'; end if;
  insert into alunos(modalidade, user_id, email_acesso, nome, nascimento, telefone,
                     resp_nome, resp_parentesco, resp_telefone, acesso, status,
                     contrato_aceito_em, contrato_aceito_por, contrato_versao)
  values (p_mod, auth.uid(), v_email, trim(p_nome), p_nascimento, p_telefone,
          nullif(trim(p_resp_nome),''), p_resp_parentesco, p_resp_telefone,
          case when v_menor then 'responsavel' else 'aluno' end, 'pendente',
          now(), case when v_menor then trim(p_resp_nome) else trim(p_nome) end, v_ver)
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.aceitar_contrato(p_aluno uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update alunos a set contrato_aceito_em = now(),
         contrato_aceito_por = case when a.acesso = 'responsavel' and a.resp_nome is not null then a.resp_nome else a.nome end,
         contrato_versao = (select c.contrato_versao from config c where c.modalidade = a.modalidade)
  where a.id = p_aluno and a.user_id = auth.uid();
  if not found then raise exception 'Não permitido'; end if;
end $$;

create or replace function public.contrato_publico(p_mod text)
returns table(texto text, versao int)
language sql stable security definer set search_path = public as $$
  select contrato_texto, contrato_versao from config where modalidade = p_mod $$;

create or replace function public.ranking_mes(p_mod text, p_mes date)
returns table(aluno_id uuid, nome text, pts int, ouros int, comps int, freq int)
language sql stable security definer set search_path = public as $$
  select a.id, a.nome,
    coalesce((select sum(case c.colocacao when 1 then 3 when 2 then 2 else 1 end) from competicoes c
              where c.aluno_id = a.id and c.status = 'confirmado'
                and date_trunc('month', c.data) = date_trunc('month', p_mes)), 0)::int,
    (select count(*) from competicoes c where c.aluno_id = a.id and c.status = 'confirmado' and c.colocacao = 1
       and date_trunc('month', c.data) = date_trunc('month', p_mes))::int,
    (select count(*) from competicoes c where c.aluno_id = a.id and c.status = 'confirmado'
       and date_trunc('month', c.data) = date_trunc('month', p_mes))::int,
    (select count(*) from presencas p where p.aluno_id = a.id
       and date_trunc('month', p.data) = date_trunc('month', p_mes))::int
  from alunos a
  where a.modalidade = p_mod and a.status = 'ativo' and public.is_member(p_mod) $$;

create or replace function public.gerar_mensalidades(p_mod text, p_comp date) returns int
language plpgsql security definer set search_path = public as $$
declare n int; v numeric;
begin
  if not public.is_resp(p_mod) then raise exception 'Sem permissão'; end if;
  select preco into v from config where modalidade = p_mod;
  insert into mensalidades(aluno_id, modalidade, competencia, valor)
  select a.id, p_mod, date_trunc('month', p_comp)::date, coalesce(v, 0)
  from alunos a where a.modalidade = p_mod and a.status = 'ativo'
  on conflict (aluno_id, competencia) do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

-- ---------------------------------------------------------------------
-- SEGURANÇA (quem pode ver e mexer em quê)
-- ---------------------------------------------------------------------
alter table public.config         enable row level security;
alter table public.perfis         enable row level security;
alter table public.papeis         enable row level security;
alter table public.convites_staff enable row level security;
alter table public.alunos         enable row level security;
alter table public.graduacoes     enable row level security;
alter table public.presencas      enable row level security;
alter table public.competicoes    enable row level security;
alter table public.avisos         enable row level security;
alter table public.feed           enable row level security;
alter table public.mensalidades   enable row level security;
alter table public.pagamentos_online enable row level security;

do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- Configuração (valor da mensalidade e contrato): responsável edita; aluno vê; auxiliar não vê
create policy cfg_sel on public.config for select using (public.is_resp(modalidade) or public.is_aluno(modalidade));
create policy cfg_upd on public.config for update using (public.is_resp(modalidade)) with check (public.is_resp(modalidade));

create policy perf_sel on public.perfis for select using (id = auth.uid());
create policy perf_upd on public.perfis for update using (id = auth.uid()) with check (id = auth.uid());

create policy pap_sel on public.papeis for select using (user_id = auth.uid() or public.is_resp(modalidade));
create policy pap_del on public.papeis for delete using (public.is_resp(modalidade) and papel = 'aux');

create policy conv_sel on public.convites_staff for select using (public.is_resp(modalidade));
create policy conv_ins on public.convites_staff for insert with check (public.is_resp(modalidade) and papel = 'aux');
create policy conv_del on public.convites_staff for delete using (public.is_resp(modalidade) and papel = 'aux');

-- Alunos: o próprio aluno vê o seu cadastro; professores veem os da modalidade; só o responsável altera
create policy al_sel on public.alunos for select using (user_id = auth.uid() or public.is_staff(modalidade));
create policy al_ins on public.alunos for insert with check (public.is_resp(modalidade));
create policy al_upd on public.alunos for update using (public.is_resp(modalidade)) with check (public.is_resp(modalidade));

create policy grad_sel on public.graduacoes for select using (public.owns_aluno(aluno_id) or public.is_resp(modalidade));

create policy pres_sel on public.presencas for select using (public.owns_aluno(aluno_id) or public.is_staff(modalidade));
create policy pres_ins on public.presencas for insert with check (public.is_staff(modalidade)
  and exists(select 1 from public.alunos a where a.id = aluno_id and a.modalidade = presencas.modalidade));
create policy pres_del on public.presencas for delete using (public.is_staff(modalidade));

create policy comp_sel on public.competicoes for select using (public.owns_aluno(aluno_id) or public.is_staff(modalidade));
create policy comp_ins on public.competicoes for insert with check (
  exists(select 1 from public.alunos a where a.id = aluno_id and a.modalidade = competicoes.modalidade)
  and (public.is_staff(modalidade) or (public.owns_aluno(aluno_id) and status = 'pendente')));
create policy comp_upd on public.competicoes for update using (public.is_staff(modalidade)) with check (public.is_staff(modalidade));
create policy comp_del on public.competicoes for delete using (public.is_staff(modalidade));

create policy av_sel on public.avisos for select using (public.is_member(modalidade));
create policy av_ins on public.avisos for insert with check (public.is_staff(modalidade));
create policy av_del on public.avisos for delete using (public.is_staff(modalidade));

create policy feed_sel on public.feed for select using (public.is_member(modalidade));
create policy feed_ins on public.feed for insert with check (public.is_staff(modalidade));
create policy feed_del on public.feed for delete using (public.is_staff(modalidade));

-- Mensalidades: só o responsável e o próprio aluno (auxiliar não vê valores)
create policy men_sel on public.mensalidades for select using (public.is_resp(modalidade) or public.owns_aluno(aluno_id));
create policy men_ins on public.mensalidades for insert with check (public.is_resp(modalidade));
create policy men_upd on public.mensalidades for update using (public.is_resp(modalidade)) with check (public.is_resp(modalidade));
create policy men_del on public.mensalidades for delete using (public.is_resp(modalidade));

-- Pagamentos online: responsável e o próprio aluno veem; só o servidor registra
create policy po_sel on public.pagamentos_online for select using (public.is_resp(modalidade) or public.owns_aluno(aluno_id));

grant execute on function public.contrato_publico(text) to anon, authenticated;
grant execute on function public.solicitar_matricula(text,text,date,text,text,text,text) to authenticated;
grant execute on function public.aceitar_contrato(uuid) to authenticated;
grant execute on function public.ranking_mes(text,date) to authenticated;
grant execute on function public.gerar_mensalidades(text,date) to authenticated;

-- ---------------------------------------------------------------------
-- FOTOS DO FEED (privadas: só membros da modalidade veem)
-- ---------------------------------------------------------------------
insert into storage.buckets(id, name, public) values ('feed', 'feed', false) on conflict (id) do nothing;
drop policy if exists feed_obj_sel on storage.objects;
drop policy if exists feed_obj_ins on storage.objects;
drop policy if exists feed_obj_del on storage.objects;
create policy feed_obj_sel on storage.objects for select
  using (bucket_id = 'feed' and public.is_member((storage.foldername(name))[1]));
create policy feed_obj_ins on storage.objects for insert
  with check (bucket_id = 'feed' and public.is_staff((storage.foldername(name))[1]));
create policy feed_obj_del on storage.objects for delete
  using (bucket_id = 'feed' and public.is_staff((storage.foldername(name))[1]));

-- ---------------------------------------------------------------------
-- DADOS INICIAIS
-- ---------------------------------------------------------------------
-- Contas criadas antes deste código rodar também ganham perfil
insert into public.perfis(id, nome, email)
select id, coalesce(raw_user_meta_data->>'nome',''), lower(email) from auth.users
on conflict (id) do nothing;

insert into public.config(modalidade, preco, dia_vencimento, contrato_texto) values
('judo', 120, 10, $c$MODELO DE CONTRATO — revise o texto antes de usar.

1. OBJETO
Prestação de aulas de Judô sob responsabilidade do Prof. Ruhan Silva.

2. MENSALIDADE
A mensalidade vence todo dia 10 e pode ser paga por cartão, Pix ou em espécie diretamente ao professor responsável.

3. SAÚDE E SEGURANÇA
O aluno declara estar apto à prática esportiva e se compromete a informar qualquer condição de saúde relevante.

4. USO DE IMAGEM
O aluno autoriza o uso de fotos dos treinos no feed interno do aplicativo.

5. CANCELAMENTO
O contrato pode ser cancelado a qualquer momento, mediante aviso com 30 dias de antecedência.

6. MENORES DE IDADE
Para alunos menores de 18 anos, este contrato é aceito pelo responsável legal.$c$),
('jj', 150, 10, $c$MODELO DE CONTRATO — revise o texto antes de usar.

1. OBJETO
Prestação de aulas de Jiu-Jitsu sob responsabilidade do Prof. Renan Pinheiro.

2. MENSALIDADE
A mensalidade vence todo dia 10 e pode ser paga por cartão, Pix ou em espécie diretamente ao professor responsável.

3. SAÚDE E SEGURANÇA
O aluno declara estar apto à prática esportiva e se compromete a informar qualquer condição de saúde relevante.

4. USO DE IMAGEM
O aluno autoriza o uso de fotos dos treinos no feed interno do aplicativo.

5. CANCELAMENTO
O contrato pode ser cancelado a qualquer momento, mediante aviso com 30 dias de antecedência.

6. MENORES DE IDADE
Para alunos menores de 18 anos, este contrato é aceito pelo responsável legal.$c$)
on conflict (modalidade) do nothing;

-- Professores responsáveis (recebem o acesso ao criar a conta com este e-mail)
insert into public.convites_staff(email, modalidade, papel, nome) values
('ruhansilva92@gmail.com', 'judo', 'resp', 'Ruhan Silva'),
('renanjiujitsu@gmail.com', 'jj',   'resp', 'Renan Pinheiro')
on conflict (email, modalidade) do nothing;

-- >>> ATUALIZAÇÃO 3 (incluída) <<<
-- =====================================================================
--  ATUALIZAÇÃO 3 — pagamentos online, valor por aluno e notificações
--  Pode rodar mais de uma vez sem problema.
-- =====================================================================

-- ---------- Pagamento online (InfinitePay) ----------
alter table public.config add column if not exists infinitepay_handle text;

create table if not exists public.pagamentos_online (
  id                  bigserial primary key,
  order_nsu           text unique not null,
  mensalidade_id      bigint references public.mensalidades(id) on delete cascade,
  aluno_id            uuid references public.alunos(id) on delete cascade,
  modalidade          text not null,
  url                 text,
  valor_centavos      int,
  status              text not null default 'aberto',
  capture_method      text,
  valor_pago_centavos int,
  parcelas            int,
  transaction_nsu     text,
  slug                text,
  receipt_url         text,
  criado_por          uuid,
  criado_em           timestamptz not null default now(),
  pago_em             timestamptz
);
alter table public.pagamentos_online enable row level security;
drop policy if exists po_sel on public.pagamentos_online;
create policy po_sel on public.pagamentos_online for select
  using (public.is_resp(modalidade) or public.owns_aluno(aluno_id));

-- ---------- Valor da mensalidade por aluno (só o professor responsável vê e altera) ----------
create table if not exists public.valores_alunos (
  aluno_id      uuid primary key references public.alunos(id) on delete cascade,
  modalidade    text not null check (modalidade in ('judo','jj','jj2')),
  valor         numeric(10,2) not null check (valor >= 0),
  obs           text,
  atualizado_em timestamptz not null default now()
);
alter table public.valores_alunos enable row level security;
drop policy if exists va_all on public.valores_alunos;
create policy va_all on public.valores_alunos for all
  using (public.is_resp(modalidade))
  with check (public.is_resp(modalidade)
    and exists(select 1 from public.alunos a where a.id = aluno_id and a.modalidade = valores_alunos.modalidade));

-- O valor padrão da mensalidade fica só com o responsável; o aluno recebe o resto por esta função
drop policy if exists cfg_sel on public.config;
create policy cfg_sel on public.config for select using (public.is_resp(modalidade));

create or replace function public.config_aluno(p_mod text)
returns table(dia_vencimento int, contrato_texto text, contrato_versao int, infinitepay_handle text)
language sql stable security definer set search_path = public as $$
  select c.dia_vencimento, c.contrato_texto, c.contrato_versao, c.infinitepay_handle
  from config c where c.modalidade = p_mod and (public.is_aluno(p_mod) or public.is_staff(p_mod)) $$;
grant execute on function public.config_aluno(text) to authenticated;

-- Mensalidades usam o valor do aluno (se houver) ou o padrão
create or replace function public.gerar_mensalidades(p_mod text, p_comp date) returns int
language plpgsql security definer set search_path = public as $$
declare n int; v numeric;
begin
  if not public.is_resp(p_mod) then raise exception 'Sem permissão'; end if;
  select preco into v from config where modalidade = p_mod;
  insert into mensalidades(aluno_id, modalidade, competencia, valor)
  select a.id, p_mod, date_trunc('month', p_comp)::date, coalesce(va.valor, v, 0)
  from alunos a left join valores_alunos va on va.aluno_id = a.id
  where a.modalidade = p_mod and a.status = 'ativo'
  on conflict (aluno_id, competencia) do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

-- ---------- Notificações no celular ----------
create table if not exists public.push_inscricoes (
  endpoint      text primary key,
  user_id       uuid not null references auth.users(id) on delete cascade,
  p256dh        text not null,
  auth          text not null,
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index if not exists push_user on public.push_inscricoes(user_id);
alter table public.push_inscricoes enable row level security;
drop policy if exists push_sel on public.push_inscricoes;
create policy push_sel on public.push_inscricoes for select using (user_id = auth.uid());

create table if not exists public.notificacoes_log (
  chave     text primary key,
  user_id   uuid,
  enviado_em timestamptz not null default now()
);
alter table public.notificacoes_log enable row level security;   -- só o servidor usa

create table if not exists public.app_segredos (
  nome  text primary key,
  valor text not null
);
alter table public.app_segredos enable row level security;       -- só o servidor usa (nenhuma política = ninguém lê pelo app)

create or replace function public.salvar_inscricao(p_endpoint text, p_p256dh text, p_auth text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Faça login primeiro'; end if;
  insert into push_inscricoes(endpoint, user_id, p256dh, auth) values (p_endpoint, auth.uid(), p_p256dh, p_auth)
  on conflict (endpoint) do update set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, atualizado_em = now();
end $$;

create or replace function public.remover_inscricao(p_endpoint text) returns void
language sql security definer set search_path = public as $$
  delete from push_inscricoes where endpoint = p_endpoint and user_id = auth.uid() $$;

grant execute on function public.salvar_inscricao(text,text,text) to authenticated;
grant execute on function public.remover_inscricao(text) to authenticated;

-- >>> REFORÇO DE PERMISSÕES <<<
-- Visitantes sem login não precisam chamar nenhuma função do app
revoke execute on function public.aceitar_contrato(uuid) from anon, public;
revoke execute on function public.config_aluno(text) from anon, public;
revoke execute on function public.contrato_publico(text) from anon, public;
revoke execute on function public.gerar_mensalidades(text,date) from anon, public;
revoke execute on function public.is_aluno(text) from anon, public;
revoke execute on function public.is_member(text) from anon, public;
revoke execute on function public.is_resp(text) from anon, public;
revoke execute on function public.is_staff(text) from anon, public;
revoke execute on function public.owns_aluno(uuid) from anon, public;
revoke execute on function public.ranking_mes(text,date) from anon, public;
revoke execute on function public.remover_inscricao(text) from anon, public;
revoke execute on function public.salvar_inscricao(text,text,text) from anon, public;
revoke execute on function public.solicitar_matricula(text,text,date,text,text,text,text) from anon, public;
grant execute on function public.aceitar_contrato(uuid), public.config_aluno(text), public.contrato_publico(text),
  public.gerar_mensalidades(text,date), public.is_aluno(text), public.is_member(text), public.is_resp(text),
  public.is_staff(text), public.owns_aluno(uuid), public.ranking_mes(text,date), public.remover_inscricao(text),
  public.salvar_inscricao(text,text,text), public.solicitar_matricula(text,text,date,text,text,text,text) to authenticated;
-- Funções de gatilho não são chamadas pelo app
revoke execute on function public.tg_alunos_after() from anon, authenticated, public;
revoke execute on function public.tg_alunos_before() from anon, authenticated, public;
revoke execute on function public.tg_convite() from anon, authenticated, public;
revoke execute on function public.tg_novo_usuario() from anon, authenticated, public;
alter function public.tg_config() set search_path = public;


-- =====================================================================
--  ATUALIZAÇÃO 4 — Pix, pedido de link do cartão, faixas do Judô com ponteira e check-in
-- =====================================================================

-- ---------- Pix (cada professor responsável configura o seu) ----------
alter table public.config add column if not exists pix_chave  text;
alter table public.config add column if not exists pix_nome   text;
alter table public.config add column if not exists pix_cidade text;

create or replace function public.dados_pix(p_mod text)
returns table(pix_chave text, pix_nome text, pix_cidade text)
language sql stable security definer set search_path = public as $$
  select c.pix_chave, c.pix_nome, c.pix_cidade from config c
  where c.modalidade = p_mod and (public.is_aluno(p_mod) or public.is_staff(p_mod)) $$;

-- ---------- Mensalidade: pedido de link do cartão e aviso de pagamento ----------
alter table public.mensalidades add column if not exists link_pagamento     text;
alter table public.mensalidades add column if not exists link_solicitado_em timestamptz;
alter table public.mensalidades add column if not exists informado_em       timestamptz;
alter table public.mensalidades add column if not exists informado_metodo   text;

create or replace function public.solicitar_link_cartao(p_mensalidade bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  update mensalidades m set link_solicitado_em = now()
  where m.id = p_mensalidade and m.status = 'pendente'
    and exists(select 1 from alunos a where a.id = m.aluno_id and a.user_id = auth.uid());
  if not found then raise exception 'Não permitido'; end if;
end $$;

create or replace function public.informar_pagamento(p_mensalidade bigint, p_metodo text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_metodo not in ('Pix', 'Cartão') then raise exception 'Forma de pagamento inválida'; end if;
  update mensalidades m set informado_em = now(), informado_metodo = p_metodo
  where m.id = p_mensalidade and m.status = 'pendente'
    and exists(select 1 from alunos a where a.id = m.aluno_id and a.user_id = auth.uid());
  if not found then raise exception 'Não permitido'; end if;
end $$;

-- ---------- Check-in do treino ----------
create table if not exists public.checkins (
  aluno_id      uuid not null references public.alunos(id) on delete cascade,
  data          date not null,
  modalidade    text not null check (modalidade in ('judo','jj','jj2')),
  vai           boolean not null,
  atualizado_em timestamptz not null default now(),
  primary key (aluno_id, data)
);
create index if not exists checkins_mod_data on public.checkins(modalidade, data);
alter table public.checkins enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'checkins' and policyname = 'ck_sel') then
    create policy ck_sel on public.checkins for select using (public.owns_aluno(aluno_id) or public.is_staff(modalidade));
  end if;
end $$;

create or replace function public.fazer_checkin(p_aluno uuid, p_vai boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_mod text; v_dia date := (now() at time zone 'America/Belem')::date;
begin
  select modalidade into v_mod from alunos where id = p_aluno and user_id = auth.uid() and status = 'ativo';
  if v_mod is null then raise exception 'Não permitido'; end if;
  insert into checkins(aluno_id, data, modalidade, vai) values (p_aluno, v_dia, v_mod, p_vai)
  on conflict (aluno_id, data) do update set vai = excluded.vai, atualizado_em = now();
end $$;

create or replace function public.checkins_hoje(p_mod text) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from checkins
  where modalidade = p_mod and vai and data = (now() at time zone 'America/Belem')::date and public.is_member(p_mod) $$;

-- ---------- Permissões das funções novas (só quem está logado) ----------
revoke execute on function public.dados_pix(text) from anon, public;
revoke execute on function public.solicitar_link_cartao(bigint) from anon, public;
revoke execute on function public.informar_pagamento(bigint, text) from anon, public;
revoke execute on function public.fazer_checkin(uuid, boolean) from anon, public;
revoke execute on function public.checkins_hoje(text) from anon, public;
grant execute on function public.dados_pix(text), public.solicitar_link_cartao(bigint), public.informar_pagamento(bigint, text),
  public.fazer_checkin(uuid, boolean), public.checkins_hoje(text) to authenticated;


-- ---------- Faixas do Judô com ponteira: agora são 13 (0 a 12) ----------
-- Branca, Branca/ponta cinza, Cinza, Cinza/ponta azul, Azul, Azul/ponta amarela, Amarela,
-- Amarela/ponta laranja, Laranja, Verde, Roxa, Marrom, Preta. Roda uma vez só.
do $$
begin
  if not exists (select 1 from public.app_segredos where nome = 'mig_faixas_judo_ponteira') then
    alter table public.alunos drop constraint if exists alunos_faixa_check;
    alter table public.alunos add constraint alunos_faixa_check check (faixa between 0 and 12);
    alter table public.alunos disable trigger alunos_after;   -- não criar histórico falso de graduação
    update public.alunos     set faixa = (array[0,2,4,6,8,9,10,11,12])[faixa + 1] where modalidade = 'judo' and faixa between 0 and 8;
    update public.graduacoes set faixa = (array[0,2,4,6,8,9,10,11,12])[faixa + 1] where modalidade = 'judo' and faixa between 0 and 8;
    alter table public.alunos enable trigger alunos_after;
    insert into public.app_segredos(nome, valor) values ('mig_faixas_judo_ponteira', now()::text);
  end if;
end $$;
-- =====================================================================
--  ATUALIZAÇÃO 5 — Aluno inativo para de pagar; ao reativar, volta a pagar
-- =====================================================================
-- Inativou: apaga só as mensalidades NÃO pagas (as pagas continuam no histórico dele).
-- Ativou de novo (ou matrícula aprovada): cria a mensalidade do mês atual.
create or replace function public.tg_alunos_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.status = 'ativo' and new.status <> 'ativo' then
    delete from mensalidades where aluno_id = new.id and status = 'pendente';
  elsif new.status = 'ativo' and old.status is distinct from 'ativo' then
    insert into mensalidades(aluno_id, modalidade, competencia, valor)
    select new.id, new.modalidade, date_trunc('month', now() at time zone 'America/Belem')::date,
           coalesce((select va.valor from valores_alunos va where va.aluno_id = new.id limit 1),
                    (select c.preco from config c where c.modalidade = new.modalidade), 0)
    on conflict (aluno_id, competencia) do nothing;
  end if;
  return null;
end $$;
do $$ begin
  if not exists (select 1 from pg_trigger where tgname = 'alunos_status' and tgrelid = 'public.alunos'::regclass) then
    create trigger alunos_status after update of status on public.alunos
      for each row execute function public.tg_alunos_status();
  end if;
end $$;
revoke execute on function public.tg_alunos_status() from anon, authenticated, public;

-- Limpeza: quem já está inativo não fica devendo mensalidade em aberto
delete from public.mensalidades m using public.alunos a
where a.id = m.aluno_id and a.status <> 'ativo' and m.status = 'pendente';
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
-- =====================================================================
--  ATUALIZAÇÃO 7 — Jiu-Jitsu com duas turmas separadas: Professor Renan ('jj') e Professora Anne ('jj2')
--  Cada turma é uma área separada (alunos, valores, Pix, avisos, fotos, ranking, contrato).
-- =====================================================================

-- 1) Aceitar 'jj2' em todas as tabelas que guardam a modalidade
do $$ declare r record; nd text; begin
  for r in select c.conrelid::regclass as tbl, c.conname, pg_get_constraintdef(c.oid) as def
           from pg_constraint c join pg_namespace n on n.oid = c.connamespace
           where n.nspname = 'public' and c.contype = 'c'
             and pg_get_constraintdef(c.oid) like '%''jj''::text%' and pg_get_constraintdef(c.oid) not like '%jj2%'
  loop
    nd := replace(r.def, '''jj''::text]', '''jj''::text, ''jj2''::text]');
    execute format('alter table %s drop constraint %I', r.tbl, r.conname);
    execute format('alter table %s add constraint %I %s', r.tbl, r.conname, nd);
  end loop;
end $$;

-- 2) Matrícula aceita a turma nova
do $$ declare d text; begin
  select pg_get_functiondef('public.solicitar_matricula(text,text,date,text,text,text,text)'::regprocedure) into d;
  if d not like '%jj2%' then execute replace(d, '(''judo'',''jj'')', '(''judo'',''jj'',''jj2'')'); end if;
end $$;

-- 3) Configuração da turma da Anne: começa igual à do Jiu-Jitsu (valor, vencimento, contrato), sem o Pix do Renan
do $$ begin
  if not exists (select 1 from public.config where modalidade = 'jj2') then
    create temp table _cfg on commit drop as select * from public.config where modalidade = 'jj';
    update _cfg set modalidade = 'jj2', pix_chave = null, pix_nome = null, pix_cidade = null, infinitepay_handle = null;
    insert into public.config select * from _cfg;
  end if;
end $$;

-- 4) Acesso da professora responsável (se ela já tiver conta, libera na hora; senão, quando criar a conta)
insert into public.convites_staff(email, modalidade, papel, nome)
select 'cleycianebjj23@gmail.com', 'jj2', 'resp', 'Cleyciane Araújo'
where not exists (select 1 from public.convites_staff where email = 'cleycianebjj23@gmail.com' and modalidade = 'jj2')
  and not exists (select 1 from public.papeis p join auth.users u on u.id = p.user_id where lower(u.email) = 'cleycianebjj23@gmail.com' and p.modalidade = 'jj2');


-- =====================================================================
--  ATUALIZAÇÃO 8 — Excluir aluno de vez
--  Só o professor responsável pela turma pode excluir.
--  Apaga a matrícula e tudo ligado a ela (mensalidades, presenças, graduações,
--  competições, check-ins, dados pessoais/CPF, valor combinado, leituras de avisos,
--  pagamentos pelo app). A conta de acesso (login) só é apagada se a pessoa não tiver
--  outra matrícula (ex.: irmão no mesmo login, outra turma) nem for professor/auxiliar.
--  Se voltar, a pessoa faz a matrícula de novo (pode usar o mesmo e-mail).
-- =====================================================================
create or replace function public.excluir_aluno(p_aluno uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  a record;
  outros int;
  staff int;
  conta_apagada boolean := false;
begin
  select * into a from alunos where id = p_aluno;
  if not found then raise exception 'Aluno não encontrado.'; end if;
  if not public.is_resp(a.modalidade) then
    raise exception 'Só o professor responsável pela turma pode excluir o aluno.';
  end if;

  delete from alunos where id = p_aluno;  -- o resto sai junto (on delete cascade)

  if a.user_id is not null and a.user_id <> auth.uid() then
    select count(*) into outros from alunos where user_id = a.user_id;
    select count(*) into staff  from papeis where user_id = a.user_id;
    if outros = 0 and staff = 0 then
      delete from notificacoes_log where user_id = a.user_id;
      delete from auth.users where id = a.user_id;  -- perfil e avisos no celular saem junto
      conta_apagada := true;
    end if;
  end if;

  return jsonb_build_object('ok', true, 'conta_apagada', conta_apagada);
end $$;

revoke execute on function public.excluir_aluno(uuid) from public, anon;
grant execute on function public.excluir_aluno(uuid) to authenticated;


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
