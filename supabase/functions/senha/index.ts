// =====================================================================
//  FUNÇÃO "senha" — professor responsável gera uma senha temporária para o aluno
//  (sem depender de e-mail). No próximo login o app pede para o aluno criar a dele.
//  Também: qualquer pessoa troca o próprio e-mail de acesso (acao: 'trocar_email'),
//  confirmando a senha atual. Não precisa receber e-mail.
// =====================================================================
import { createClient } from 'npm:@supabase/supabase-js@2';

const SUPA_URL = Deno.env.get('SUPABASE_URL') ?? '';
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? Deno.env.get('SUPABASE_SECRET_KEY') ?? '';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
const ANON = Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? '';
const admin = createClient(SUPA_URL, SERVICE, { auth: { persistSession: false, autoRefreshToken: false } });
const emailValido = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

// Troca o e-mail de acesso da própria conta
async function trocarEmail(user, body) {
  const novo = String(body.novo_email || '').trim().toLowerCase();
  const senha = String(body.senha_atual || '');
  if (!emailValido(novo)) return json({ erro: 'Digite um e-mail válido.' }, 400);
  if (novo === String(user.email || '').toLowerCase()) return json({ erro: 'Esse já é o seu e-mail de acesso.' }, 400);
  if (!senha) return json({ erro: 'Digite a sua senha atual.' }, 400);
  // confere a senha atual
  const anon = createClient(SUPA_URL, ANON, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error: errSenha } = await anon.auth.signInWithPassword({ email: user.email, password: senha });
  if (errSenha) return json({ erro: 'Senha atual incorreta.' }, 400);
  try { await anon.auth.signOut({ scope: 'local' }); } catch { /* ok */ }
  // e-mail já usado por outra conta?
  const { data: ja } = await admin.from('perfis').select('id').eq('email', novo).maybeSingle();
  if (ja && ja.id !== user.id) return json({ erro: 'Esse e-mail já é usado por outra conta.' }, 400);
  const { error } = await admin.auth.admin.updateUserById(user.id, { email: novo, email_confirm: true });
  if (error) return json({ erro: /already|registered|exists/i.test(error.message) ? 'Esse e-mail já é usado por outra conta.' : 'Não foi possível trocar o e-mail: ' + error.message }, 400);
  await admin.from('perfis').update({ email: novo }).eq('id', user.id);
  await admin.from('alunos').update({ email_acesso: novo }).eq('user_id', user.id);  // matrículas ligadas a esta conta
  console.log('e-mail de acesso trocado', { user: user.id });
  return json({ ok: true, email: novo });
}

// 4 letras + 4 números, sem caracteres que confundem (l, o, 0, 1)
function senhaTemporaria() {
  const L = 'abcdefghjkmnpqrstuvwxyz', N = '23456789';
  const r = crypto.getRandomValues(new Uint32Array(8));
  let s = '';
  for (let i = 0; i < 4; i++) s += L[r[i] % L.length];
  for (let i = 4; i < 8; i++) s += N[r[i] % N.length];
  return s;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ ok: true, servico: 'senha' });
  try {
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: quem } = token ? await admin.auth.getUser(token) : { data: null };
    const prof = quem?.user;
    if (!prof) return json({ erro: 'Sua sessão expirou. Entre de novo no app.' }, 401);

    let body = {}; try { body = await req.json(); } catch { body = {}; }
    if (body.acao === 'trocar_email') return await trocarEmail(prof, body);
    const { data: a } = await admin.from('alunos').select('id,modalidade,user_id,nome').eq('id', body.aluno_id || '').maybeSingle();
    if (!a) return json({ erro: 'Aluno não encontrado.' }, 404);

    const { data: papel } = await admin.from('papeis').select('papel').eq('user_id', prof.id).eq('modalidade', a.modalidade).maybeSingle();
    if (papel?.papel !== 'resp') return json({ erro: 'Só o professor responsável pode gerar senha.' }, 403);
    if (!a.user_id) return json({ erro: 'Este aluno ainda não criou conta no app.' }, 400);
    if (a.user_id === prof.id) return json({ erro: 'Para trocar a sua própria senha, use "Esqueci minha senha".' }, 400);

    const { data: staff } = await admin.from('papeis').select('user_id').eq('user_id', a.user_id).limit(1);
    if (staff && staff.length) return json({ erro: 'Esta conta é de um professor. Só o dono pode trocar a senha.' }, 403);

    const { data: alvo } = await admin.auth.admin.getUserById(a.user_id);
    if (!alvo?.user) return json({ erro: 'Conta do aluno não encontrada.' }, 404);
    const senha = senhaTemporaria();
    const { error } = await admin.auth.admin.updateUserById(a.user_id, {
      password: senha,
      user_metadata: { ...(alvo.user.user_metadata || {}), trocar_senha: true }
    });
    if (error) return json({ erro: 'Não foi possível trocar a senha: ' + error.message }, 500);
    console.log('senha temporária gerada', { aluno: a.id, por: prof.id });
    return json({ ok: true, senha, email: alvo.user.email });
  } catch (e) {
    console.error(e);
    return json({ erro: 'Erro interno: ' + (e?.message || e) }, 500);
  }
});
