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
