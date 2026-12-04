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
