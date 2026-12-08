'use strict';
/* =====================================================================
   APP JIU-JITSU E JUDÔ — versão conectada ao Supabase
   ===================================================================== */

/* ---------- ícones ---------- */
const P={
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
calendar:'<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
card:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
camera:'<path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',
medal:'<circle cx="12" cy="15" r="6"/><path d="M8.5 9.8 6 2h4l2 5 2-5h4l-2.5 7.8"/>',
users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
swap:'<path d="M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
crown:'<path d="M2 8l4 11h12l4-11-6 4-4-8-4 8z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
chev:'<path d="m9 18 6-6-6-6"/>',
back:'<path d="m15 18-6-6 6-6"/>',
file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
money:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
play:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
belt:'<path d="M2 10h20v4H2z"/><path d="M10 9l-2 9M14 9l2 9"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
alert:'<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>',
download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'
};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24">${P[n]}</svg>`;
const crown=()=>`<svg viewBox="0 0 24 24">${P.crown}</svg>`;

/* ---------- utilitários ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>'R$ '+Number(v||0).toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const initials=n=>String(n||'?').split(' ').filter(Boolean).slice(0,2).map(p=>p[0]).join('').toUpperCase();
const first=n=>String(n||'').split(' ')[0];
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const hoje=()=>iso(new Date());
const mesIni=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-01`;
const addMes=(s,n)=>{const [y,m]=s.split('-').map(Number);return mesIni(new Date(y,m-1+n,1))};
const MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DIAS=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const nomeMes=s=>MESES[+s.split('-')[1]-1];
const br=s=>{if(!s)return '';const [y,m,d]=String(s).slice(0,10).split('-');return `${d}/${m}/${y}`};
const brCurto=s=>br(s).slice(0,5);
const dataHora=ts=>{if(!ts)return '';const d=new Date(ts);return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} às ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const dataExt=s=>{const [y,m,d]=s.split('-').map(Number);const dt=new Date(y,m-1,d);return `${DIAS[dt.getDay()]}, ${d} de ${MESES[m-1].toLowerCase()}`};
function idade(n){if(!n)return null;const [y,m,d]=n.split('-').map(Number);const t=new Date();let a=t.getFullYear()-y;if(t.getMonth()+1<m||(t.getMonth()+1===m&&t.getDate()<d))a--;return a}
function quando(ts){const d=new Date(ts),n=new Date();const min=Math.round((n-d)/60000);if(min<2)return 'agora';if(min<60)return `há ${min} min`;
 if(iso(d)===iso(n))return `hoje, ${pad(d.getHours())}h${pad(d.getMinutes())}`;const o=new Date(n);o.setDate(o.getDate()-1);if(iso(d)===iso(o))return `ontem, ${pad(d.getHours())}h${pad(d.getMinutes())}`;return dataHora(ts)}
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
let toastT;
function toast(msg,err){const t=$('#toast');t.className='toast'+(err?' err':'');t.innerHTML=ic(err?'alert':'check')+esc(msg);requestAnimationFrame(()=>t.classList.add('on'));clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),err?4200:2600)}
function openSheet(html){const sh=$('#sheet');sh.innerHTML='<div class="grab"></div>'+html;sh.scrollTop=0;$('#sheetbg').classList.add('on')}
function closeSheet(){$('#sheetbg').classList.remove('on')}
let busyN=0;function busy(v){busyN+=v?1:-1;if(busyN<0)busyN=0;$('#busy').classList.toggle('on',busyN>0)}

/* ---------- dados fixos ---------- */
const MODS={
  judo:{nome:'Judô',prof:'Ruhan Silva',titulo:'Prof. Ruhan Silva',logo:'img/judo_logo.webp',fam:'judo'},
  jj:{nome:'Jiu-Jitsu',prof:'Renan Pinheiro',titulo:'Prof. Renan Pinheiro',turma:'Professor Renan',logo:'img/jj_logo.webp',fam:'jj'},
  jj2:{nome:'Jiu-Jitsu',prof:'Cleyciane Araújo',titulo:'Prof.ª Cleyciane Araújo',turma:'Professora Cleyciane',logo:'img/jj_logo.webp',fam:'jj'}
};
// turmas do mesmo esporte (Jiu-Jitsu do Renan e da Cleyciane) usam as mesmas faixas e o mesmo visual, mas os dados são separados
// tela de computador (a mesma regra do CSS)
const DESK=()=>{try{return matchMedia('(min-width: 1000px)').matches}catch(e){return false}};
const fam=m=>(MODS[m]&&MODS[m].fam)||m;
const rotResp=m=>m==='jj2'?'Professora responsável':'Professor responsável';
const nomeMod=m=>MODS[m]?MODS[m].nome+(MODS[m].turma?' · '+MODS[m].turma:''):'';
const BELTS={
  judo:[['Branca','#f2f2f2'],['Branca ponta cinza','#f2f2f2','#8d8f94'],['Cinza','#8d8f94'],['Cinza ponta azul','#8d8f94','#1f5fd6'],['Azul','#1f5fd6'],['Azul ponta amarela','#1f5fd6','#f3c623'],['Amarela','#f3c623'],['Amarela ponta laranja','#f3c623','#ff8a1f'],['Laranja','#ff8a1f'],['Verde','#2f9e4f'],['Roxa','#7b3fb5'],['Marrom','#6b4226'],['Preta','#141414']],
  jj:[['Branca','#f2f2f2'],['Cinza','#8d8f94'],['Amarela','#f3c623'],['Laranja','#ff8a1f'],['Verde','#2f9e4f'],['Azul','#1f5fd6'],['Roxa','#7b3fb5'],['Marrom','#6b4226'],['Preta','#141414']]
};
BELTS.jj2=BELTS.jj;
const COL={1:['Ouro','m1','1º'],2:['Prata','m2','2º'],3:['Bronze','m3','3º'],0:['Participação','m0','P']};
const STAFF_TABS=['painel','chamada','publicar','comps','gestao'];

/* ---------- conexão ---------- */
const CFG=window.APP_CONFIG||{};
let sb=null;
const ERROS=[[/Invalid login credentials/i,'E-mail ou senha incorretos.'],[/already registered|already been registered/i,'Este e-mail já tem conta. Use "Entrar".'],
 [/Email not confirmed/i,'Confirme seu e-mail antes de entrar (veja sua caixa de entrada).'],[/at least 6 characters|Password should/i,'A senha precisa ter pelo menos 6 caracteres.'],
 [/row-level security|permission denied|Não permitido|Sem permissão/i,'Você não tem permissão para isso.'],[/Failed to fetch|NetworkError|network/i,'Sem conexão com a internet. Tente de novo.'],
 [/rate limit|too many/i,'Muitas tentativas. Aguarde alguns minutos.'],[/invalid email|Unable to validate email/i,'E-mail inválido.'],[/duplicate key/i,'Esse registro já existe.']];
const traduz=m=>{for(const [r,t] of ERROS)if(r.test(m||''))return t;return m||'Algo deu errado. Tente de novo.'};
async function q(p){const r=await p;if(r&&r.error){const e=new Error(traduz(r.error.message));e.orig=r.error;console.error(r.error);throw e}return r?r.data:null}
async function qs(p,fallback){try{return await q(p)}catch(e){console.warn('opcional',e);return typeof fallback==='function'?await fallback():fallback}} // tolera banco ainda não atualizado
async function act(fn){busy(true);try{await fn()}catch(e){console.error(e);toast(e.message||'Erro',true)}finally{busy(false)}}
const uid=()=>S.sess&&S.sess.user.id;

/* ---------- retorno da tela de pagamento ---------- */
const RET=(()=>{try{const u=new URL(location.href);if(u.searchParams.get('pagamento')==='retorno'){const g=k=>u.searchParams.get(k);
  const o={order_nsu:g('order_nsu'),transaction_nsu:g('transaction_nsu'),slug:g('slug'),receipt_url:g('receipt_url'),capture_method:g('capture_method')};history.replaceState(null,'',u.pathname);return o}}catch(e){}return null})();

const ABRIR=(()=>{const h=location.hash.replace('#','');if(h==='mensalidade'||h==='financeiro'){history.replaceState(null,'',location.pathname+location.search);return h}return null})();

/* ---------- estado ---------- */
let S={mod:LS.get('mod'),scr:'boot',sess:null,ctx:null,role:null,aluno:null,pname:'',tab:null,sub:null,rk:'comp',mat:null,D:{},ch:null,chData:null,newImg:null,newBlob:null,legDraft:'',cad:{}};
function go(o){if(o.tab&&o.tab!==S.tab)S.ch=null;Object.assign(S,o);render()}
function render(keep){
  if(S.mod&&S.scr!=='escolha')document.body.dataset.mod=fam(S.mod);else document.body.removeAttribute('data-mod');
  const sh=document.getElementById('shell');if(sh)sh.classList.toggle('desk-app',S.scr==='app');
  const v={boot:vSpin,carregando:vSpin,semconfig:vSemConfig,erro:vErro,escolha:vEscolha,entrada:vEntrada,login:vLogin,cadastro:vCadastro,confirmeEmail:vConfirmeEmail,
    novasenha:vNovaSenha,retorno:vRetorno,semvinculo:vSemVinculo,aguardando:vAguardando,mat:vMat,app:vApp}[S.scr]||vErro;
  $('#app').innerHTML=v();
  if(!keep)window.scrollTo(0,0);
}

/* ---------- inicialização ---------- */
async function boot(){
  if(!window.supabase||!CFG.SUPABASE_URL||/COLE_AQUI/.test(CFG.SUPABASE_URL+CFG.SUPABASE_KEY)){S.scr='semconfig';render();return}
  sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  sb.auth.onAuthStateChange((ev,session)=>{S.sess=session;if(ev==='PASSWORD_RECOVERY'){S.scr='novasenha';render()}});
  try{const {data}=await sb.auth.getSession();S.sess=data.session}catch(e){S.sess=null}
  if(S.scr==='novasenha')return;
  if(RET&&RET.order_nsu){S.scr='retorno';S.ret={status:'conferindo'};render();
    try{const {data}=await sb.functions.invoke('pagamento',{body:{acao:'confirmar',...RET}});S.ret={status:data&&data.ok?'ok':'aguardando',metodo:data&&data.metodo}}catch(e){S.ret={status:'aguardando'}}
    render();return}
  if(S.sess)await entrarNoApp();else{S.scr=S.mod?'entrada':'escolha';render()}
}
async function entrarNoApp(){S.scr='carregando';render();
  if(S.sess&&S.sess.user&&(S.sess.user.user_metadata||{}).trocar_senha){S.forcarSenha=true;S.scr='novasenha';render();return}
  try{await loadCtx();
    if(!S.mod){const c=contextos();S.mod=c[0]?c[0].mod:null}
    if(!S.mod){S.scr='escolha';render();return}
    await decide();
  }catch(e){console.error(e);S.erro=e.message;S.scr='erro';render()}}
async function loadCtx(){const u=uid();
  const [p,a,pf]=await Promise.all([q(sb.from('papeis').select('*').eq('user_id',u)),q(sb.from('alunos').select('*').eq('user_id',u).order('criado_em')),q(sb.from('perfis').select('*').eq('id',u).maybeSingle())]);
  S.ctx={papeis:p||[],alunos:a||[],perfil:pf||{nome:(S.sess.user.user_metadata||{}).nome||''}}}
function contextos(){const c=S.ctx;if(!c)return [];const l=[];
  c.papeis.forEach(p=>l.push({mod:p.modalidade,tipo:'staff',label:nomeMod(p.modalidade),sub:p.papel==='resp'?rotResp(p.modalidade):'Professor auxiliar'}));
  c.alunos.filter(a=>a.status==='ativo'&&!c.papeis.some(p=>p.modalidade===a.modalidade)).forEach(a=>l.push({mod:a.modalidade,tipo:'aluno',id:a.id,label:nomeMod(a.modalidade),sub:'Aluno: '+a.nome}));
  return l}
async function decide(){const c=S.ctx;LS.set('mod',S.mod);S.sub=null;S.ch=null;S.newImg=null;
  const pp=c.papeis.find(x=>x.modalidade===S.mod);
  if(pp){S.role=pp.papel;S.pname=pp.nome||c.perfil.nome||'Professor';S.aluno=null;if(!STAFF_TABS.includes(S.tab)||(S.tab==='gestao'&&S.role!=='resp'))S.tab='painel';
    if(ABRIR==='financeiro'&&S.role==='resp'&&!S.abriu){S.tab='gestao';S.sub='fin';S.abriu=true}
    sincronizarNotif()}
  else{const al=c.alunos.filter(x=>x.modalidade===S.mod&&x.status==='ativo');
    if(!al.length){S.role=null;S.scr=c.alunos.some(x=>x.modalidade===S.mod&&x.status==='pendente')?'aguardando':'semvinculo';render();return}
    S.role='aluno';const pref=LS.get('aluno_'+S.mod);S.aluno=al.find(x=>x.id===pref)||al[0];if(STAFF_TABS.includes(S.tab)||!S.tab)S.tab='inicio';
    if(ABRIR==='mensalidade'&&!S.abriu){S.tab='mensal';S.abriu=true}
    sincronizarNotif()}
  S.scr='carregando';render();await loadData();S.scr='app';render()}
async function refresh(){busy(true);try{await loadData();render(true)}catch(e){toast(e.message,true)}finally{busy(false)}}

/* ---------- carregamento de dados ---------- */
async function loadData(){const m=S.mod,D={};const mi=mesIni(),prox=addMes(mi,1),ant=addMes(mi,-1),ant2=addMes(mi,-2);D.mi=mi;D.ant=ant;
  const L=[
    q(sb.from('avisos').select('*').eq('modalidade',m).order('criado_em',{ascending:false}).limit(30)).then(r=>D.avisos=r||[]),
    q(sb.from('feed').select('*').eq('modalidade',m).order('criado_em',{ascending:false}).limit(1)).then(async r=>{D.feed=(r||[])[0]||null;
      if(D.feed){let c=null;try{c=JSON.parse(LS.get('fotoUrl')||'null')}catch(e){}
        if(c&&c.path===D.feed.foto_path&&c.exp>Date.now())D.feed.url=c.url;
        else{try{const s=await sb.storage.from('feed').createSignedUrl(D.feed.foto_path,60*60*24);D.feed.url=s.data&&s.data.signedUrl;if(D.feed.url)LS.set('fotoUrl',JSON.stringify({path:D.feed.foto_path,url:D.feed.url,exp:Date.now()+20*3600e3}))}catch(e){}}}}),
    q(sb.rpc('ranking_mes',{p_mod:m,p_mes:mi})).then(r=>D.rank=r||[]),
    q(sb.rpc('ranking_mes',{p_mod:m,p_mes:ant})).then(r=>D.rankAnt=r||[]),
    qs(sb.from('turmas').select('*').eq('modalidade',m).order('inicio'),[]).then(r=>D.turmas=r||[])
  ];
  if(S.role==='aluno'){const a=S.aluno.id;const fam=familiaIds();
    L.push(
      q(sb.from('alunos').select('*').eq('id',a).single()).then(r=>{S.aluno=r}),
      q(sb.from('presencas').select('data').eq('aluno_id',a).gte('data',ant2)).then(r=>D.pres=(r||[]).map(x=>x.data)),
      q(sb.from('competicoes').select('*').eq('aluno_id',a).order('data',{ascending:false})).then(r=>D.comps=r||[]),
      q(sb.from('mensalidades').select('*').eq('aluno_id',a).order('competencia',{ascending:false}).limit(240)).then(r=>D.mens=r||[]),
      q(sb.from('graduacoes').select('*').eq('aluno_id',a).order('data',{ascending:true}).order('id',{ascending:true})).then(r=>D.grads=r||[]),
      qs(sb.rpc('config_aluno',{p_mod:m}),async()=>[await qs(sb.from('config').select('*').eq('modalidade',m).maybeSingle(),null)]).then(r=>D.cfg=(r||[])[0]||null),
      qs(sb.rpc('dados_pix',{p_mod:m}),[]).then(r=>D.pix=(r||[])[0]||null),
      qs(sb.from('checkins').select('*').in('aluno_id',fam).eq('data',hoje()),[]).then(r=>{D.cks=r||[];const meus=D.cks.filter(c=>c.aluno_id===a);D.ck=meus.find(c=>!c.turma_id)||meus[0]||null}),
      qs(sb.from('aluno_turmas').select('aluno_id,turma_id').in('aluno_id',fam),[]).then(r=>{D.minhasPor={};for(const x of r||[])(D.minhasPor[x.aluno_id]=D.minhasPor[x.aluno_id]||[]).push(x.turma_id);D.minhas=D.minhasPor[a]||[]}),
      qs(sb.rpc('checkins_hoje',{p_mod:m}),0).then(r=>D.ckN=r||0),
      qs(sb.rpc('situacao_aluno',{p_aluno:a}),null).then(r=>D.sit=r||{}),
      qs(sb.from('avisos_lidos').select('aviso_id').eq('aluno_id',a),[]).then(r=>D.lidos=new Set((r||[]).map(x=>x.aviso_id))),
      qs(sb.from('alunos_privado').select('*').eq('aluno_id',a).maybeSingle(),null).then(r=>D.priv=r));
  }else{
    L.push(
      q(sb.from('alunos').select('*').eq('modalidade',m).order('nome')).then(r=>D.alunos=r||[]),
      q(sb.from('presencas').select('aluno_id,data').eq('modalidade',m).gte('data',mi).lt('data',prox)).then(r=>D.pres=r||[]),
      q(sb.from('competicoes').select('*').eq('modalidade',m).or(`status.eq.pendente,data.gte.${mi}`).order('data',{ascending:false})).then(r=>D.comps=r||[]),
      qs(sb.from('checkins').select('aluno_id,data,vai,turma_id').eq('modalidade',m).gte('data',mi),[]).then(r=>D.ck=r||[]),
      qs(sb.from('aluno_turmas').select('aluno_id,turma_id'),[]).then(r=>D.at=r||[]));
    if(S.role==='resp')L.push(
      q(sb.from('config').select('*').eq('modalidade',m).maybeSingle()).then(r=>D.cfg=r),
      q(sb.from('papeis').select('*').eq('modalidade',m)).then(r=>D.equipe=r||[]),
      qs(sb.from('valores_alunos').select('*').eq('modalidade',m),[]).then(r=>D.valores=r||[]),
      q(sb.from('convites_staff').select('*').eq('modalidade',m)).then(r=>D.convites=r||[]),
      (async()=>{await q(sb.rpc('gerar_mensalidades',{p_mod:m,p_comp:mi}));D.mens=await q(sb.from('mensalidades').select('*').eq('modalidade',m).eq('competencia',mi))||[]})(),
      q(sb.from('mensalidades').select('*').eq('modalidade',m).eq('status','pendente').lt('competencia',mi).order('competencia')).then(r=>D.atr=r||[]),
      qs(sb.from('mensalidades').select('competencia').eq('modalidade',m).order('competencia').limit(1).maybeSingle(),null).then(r=>D.mes0=r?r.competencia:mi),
      qs(sb.from('alunos_privado').select('aluno_id,cpf,resp_cpf'),[]).then(r=>D.priv=Object.fromEntries((r||[]).map(x=>[x.aluno_id,x]))),
      (S.finMes&&S.finMes!==mi?q(sb.from('mensalidades').select('*').eq('modalidade',m).eq('competencia',S.finMes)).then(r=>D.finRows=r||[]):Promise.resolve()));
  }
  await Promise.all(L);
  if(S.role==='aluno'){D.ckNT={};const ts=new Map();for(const x of familia())for(const t of turmasHoje(x,D))ts.set(t.id,t);for(const t of ts.values())D.ckNT[t.id]=await qs(sb.rpc('checkins_turma_hoje',{p_turma:t.id}),0)}
  if(S.role!=='aluno'){const ids=(D.avisos||[]).map(v=>v.id);D.lidos=ids.length?await qs(sb.from('avisos_lidos').select('aviso_id,aluno_id,lido_em').in('aviso_id',ids),[]):[]}
  // aluno inativo não conta na mensalidade: só fica o que ele já pagou (dinheiro recebido)
  if(S.role==='resp'&&D.mens&&D.alunos){const at=new Set(D.alunos.filter(a=>a.status==='ativo').map(a=>a.id));D.mens=D.mens.filter(x=>x.status==='pago'||at.has(x.aluno_id));D.atr=(D.atr||[]).filter(x=>at.has(x.aluno_id))}
  S.D=D}

/* ---------- regras ---------- */
function ordComp(rows){return rows.filter(s=>s.comps>0).sort((x,y)=>y.pts-x.pts||y.ouros-x.ouros||y.comps-x.comps||y.freq-x.freq)}
function ordFreq(rows){return rows.filter(s=>s.freq>0).sort((x,y)=>y.freq-x.freq||y.comps-x.comps)}
function tieWhy(x,y,k){if(k==='comp'){if(x.ouros!==y.ouros)return 'mais ouros';if(x.comps!==y.comps)return 'mais competições';if(x.freq!==y.freq)return 'mais treinos';return null}
  if(x.comps!==y.comps)return 'mais competições';return null}
// prazo: dia do vencimento do mês; quem entrou depois do vencimento tem 5 dias (igual ao servidor)
function prazoMens(row,cfg){const dia=(cfg&&cfg.dia_vencimento)||10;const c=row.competencia;const y=+c.slice(0,4),m=+c.slice(5,7);
  const venc=`${c.slice(0,7)}-${pad(Math.min(dia,new Date(y,m,0).getDate()))}`;const cr=row.criado_em?iso(new Date(row.criado_em)):venc;
  return cr>venc?iso(new Date(+cr.slice(0,4),+cr.slice(5,7)-1,+cr.slice(8,10)+5)):venc}
function statusMens(row,cfg){if(row&&row.status==='pago')return 'pago';if(!row)return 'pendente';return hoje()>prazoMens(row,cfg)?'atrasado':'pendente'}
// professor: aluno com o app bloqueado por atraso
function bloqueadoLocal(id){const D=S.D,cfg=D.cfg;if(!cfg||!cfg.bloqueio_atraso)return false;return [...(D.mens||[]),...(D.atr||[])].some(m=>m.aluno_id===id&&m.status!=='pago'&&hoje()>prazoMens(m,cfg))}
/* CPF */
const soDig=v=>String(v||'').replace(/\D/g,'');
function cpfValido(v){const c=soDig(v);if(c.length!==11||/^(\d)\1{10}$/.test(c))return false;const dv=n=>{let t=0;for(let i=0;i<n;i++)t+=+c[i]*(n+1-i);const r=(t*10)%11;return r===10?0:r};return dv(9)===+c[9]&&dv(10)===+c[10]}
const fmtCpf=v=>{const c=soDig(v);return c.length===11?c.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4'):(v||'')};
const waLink=t=>{let d=soDig(t);if(!d)return '';if(d.length<=11)d='55'+d;return 'https://wa.me/'+d};
const avisoNovo=v=>Date.now()-Date.parse(v.criado_em)<30*864e5;
const naoLidos=()=>{const D=S.D;return S.role==='aluno'?(D.avisos||[]).filter(v=>avisoNovo(v)&&!(D.lidos&&D.lidos.has(v.id))):[]};
const bloqueado=()=>S.role==='aluno'&&!!(S.D&&S.D.sit&&S.D.sit.bloqueado);
const contratoBloq=()=>S.role==='aluno'&&!!(S.D&&S.D.sit&&S.D.sit.contrato_bloqueado);
const dataCurta=v=>v?new Date(v).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',timeZone:'America/Belem'}):'';
const prazoContrato=a=>{const c=S.D.cfg||{};if(S.role==='aluno')return S.D.sit&&S.D.sit.contrato_prazo;const b=[c.contrato_atualizado_em,a.criado_em,a.aluno_desde].filter(Boolean).map(x=>Date.parse(x)).filter(x=>!isNaN(x));return b.length?new Date(Math.max(...b)+15*864e5).toISOString():null};
const contratoOk=(a,cfg)=>!!(a&&a.contrato_aceito_em&&cfg&&a.contrato_versao===cfg.contrato_versao);

/* ---------- peças visuais ---------- */
function belt(mod,f,g,w=220){const [n,c,ponta]=BELTS[mod][f]||BELTS[mod][0];const tip=fam(mod)==='jj';const tc=n==='Preta'?'#c62828':'#111';
  let s=`<svg class="belt" viewBox="0 0 200 24" width="${w}" height="${Math.round(w*.12)}"><rect x="1" y="2" width="198" height="20" rx="3" fill="${c}" stroke="rgba(255,255,255,.2)"/><rect x="1" y="5" width="198" height="1.4" fill="rgba(255,255,255,.14)"/><rect x="1" y="18" width="198" height="1.4" fill="rgba(0,0,0,.2)"/>`;
  if(tip){s+=`<rect x="140" y="2" width="44" height="20" fill="${tc}"/>`;for(let i=0;i<g;i++)s+=`<rect x="${174-i*8}" y="2" width="4" height="20" fill="#fff"/>`}
  if(ponta)s+=`<rect x="1" y="2" width="34" height="20" rx="3" fill="${ponta}"/><rect x="31" y="2" width="4" height="20" fill="${ponta}"/><rect x="165" y="2" width="34" height="20" rx="3" fill="${ponta}"/><rect x="165" y="2" width="4" height="20" fill="${ponta}"/><rect x="1" y="2" width="198" height="20" rx="3" fill="none" stroke="rgba(255,255,255,.2)"/>`;
  return s+'</svg>'}
const faixaNome=(mod,f,g)=>(BELTS[mod][f]||BELTS[mod][0])[0]+(fam(mod)==='jj'&&g?` • ${g}º grau`:'');
const bdot=(mod,f)=>{const b=BELTS[mod][f]||BELTS[mod][0];return `<i class="bdot" style="background:${b[2]?`linear-gradient(90deg,${b[1]} 55%,${b[2]} 55%)`:b[1]}"></i>`};
const payBadge=p=>({pago:'<span class="badge b-ok">Em dia</span>',pendente:'<span class="badge b-warn">Pendente</span>',atrasado:'<span class="badge b-bad">Atrasado</span>'})[p];
function phArt(){return `<svg class="ph" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="pg" cx="72%" cy="12%" r="95%"><stop offset="0" style="stop-color:var(--acc);stop-opacity:.75"/><stop offset=".55" stop-color="#1a1012"/><stop offset="1" stop-color="#0b0b0e"/></radialGradient></defs><rect width="400" height="320" fill="url(#pg)"/><g stroke="rgba(255,255,255,.09)" stroke-width="1">${[0,1,2,3,4,5,6].map(i=>{const y=190+i*i*4+i*8;return `<line x1="0" y1="${y}" x2="400" y2="${y}"/>`}).join('')}${[-6,-4,-2,0,2,4,6].map(k=>`<line x1="${200+k*12}" y1="186" x2="${200+k*95}" y2="320"/>`).join('')}</g></svg><img class="ph-logo" src="${MODS[S.mod].logo}" alt="">`}
function feedCard(f){if(!f)return `<div class="feed">${phArt()}<div class="ov"><p class="cap">A foto do próximo treino aparece aqui</p><small>Os professores publicam pelo app</small></div></div>`;
  return `<div class="feed">${f.url?`<img class="ph-photo" src="${esc(f.url)}" alt="Foto do último treino">`:phArt()}<span class="tag live top"><i class="dot"></i>Último treino</span>${f.url?`<button class="dl" onclick="baixarFoto()" aria-label="Baixar foto">${ic('download')}Baixar</button>`:''}<div class="ov"><p class="cap">${esc(f.legenda||'Treino')}</p><small>${esc(f.autor_nome||'')} • ${quando(f.criado_em)}</small></div></div>`}
function kingCard(t,n,info){return `<div class="king"><span class="lab">Rei do Tatame</span><b class="kt">${t}</b><div class="kav">${crown()}${initials(n)}</div><p class="kn">${esc(n)}</p><small class="mut">${info}</small></div>`}
function kingVazio(t){return `<div class="king" style="opacity:.6"><span class="lab">Rei do Tatame</span><b class="kt">${t}</b><div class="kav">${crown()}?</div><p class="kn">A definir</p><small class="mut">sem dados ainda</small></div>`}
let fotoBlob=null;
const hdPath=p=>String(p).replace(/\.jpg$/,'_hd.jpg');
async function baixarFoto(){const f=S.D.feed;if(!f||!f.url)return;const nome=('treino-'+MODS[S.mod].nome+'-'+iso(new Date(f.criado_em))+'.jpg').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  try{if(!fotoBlob||fotoBlob.path!==f.foto_path){busy(true);try{let r=null;
      try{const s=await sb.storage.from('feed').createSignedUrl(hdPath(f.foto_path),600);if(s.data&&s.data.signedUrl){r=await fetch(s.data.signedUrl);if(!r.ok)r=null}}catch(e){r=null}
      if(!r)r=await fetch(f.url);if(!r.ok)throw new Error('http');fotoBlob={path:f.foto_path,blob:await r.blob()}}finally{busy(false)}}
    const file=new File([fotoBlob.blob],nome,{type:'image/jpeg'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Foto do treino'});return}catch(e){if(e.name==='AbortError')return;if(e.name==='NotAllowedError'){toast('Foto pronta! Toque em Baixar de novo.');return}}}
    const u=URL.createObjectURL(fotoBlob.blob);const a=document.createElement('a');a.href=u;a.download=nome;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast('Foto baixada')}
  catch(e){console.error(e);toast('Não consegui baixar a foto. Tente de novo.',true)}}
const backBar=(t)=>`<button class="back" onclick="go({sub:null})">${ic('back')}${t}</button>`;
const autor=()=>(S.role==='resp'?'Prof. ':'')+S.pname;

/* ---------- telas de entrada ---------- */
function vSpin(){return `<div class="center"><div class="spin"></div></div>`}
function vRetorno(){const r=S.ret||{};
  if(r.status==='conferindo')return `<div class="center"><div class="spin"></div><p class="mut mt16">Conferindo seu pagamento...</p></div>`;
  const ok=r.status==='ok';
  return `<div class="center"><div class="okbig" style="${ok?'':'background:linear-gradient(135deg,#d99a00,#f5b400);box-shadow:0 0 50px rgba(245,180,0,.4)'}">${ic(ok?'check':'refresh')}</div>
  <div class="h1">${ok?'Pagamento confirmado!':'Pagamento recebido'}</div>
  <p class="mut mt12">${ok?`Sua mensalidade já aparece como paga${r.metodo?' ('+esc(r.metodo)+')':''}. Obrigado!`:'A InfinitePay ainda está confirmando. Em instantes a mensalidade aparece como paga no app.'}</p>
  ${S.sess?`<button class="btn mt16" style="max-width:280px" onclick="continuarRetorno()">Continuar</button>`:`<p class="mut mt16"><b style="color:#fff">Pode fechar esta janela</b> para voltar ao app.</p><button class="link mt12" onclick="continuarRetorno()">Abrir o app aqui</button>`}</div>`}
function continuarRetorno(){S.ret=null;if(S.sess)act(entrarNoApp);else go({scr:S.mod?'entrada':'escolha'})}
function vSemConfig(){return `<div class="center"><div class="h1">Quase lá</div><p class="mut mt12">O app ainda não foi conectado ao banco de dados. Preencha o arquivo config.js.</p></div>`}
function vErro(){return `<div class="center"><div class="h1">Ops</div><p class="mut mt12">${esc(S.erro||'Não foi possível carregar.')}</p><button class="btn mt16" style="max-width:260px" onclick="entrarNoApp()">${ic('refresh')}Tentar de novo</button><button class="link mt12" onclick="sair()">Sair da conta</button></div>`}
function vEscolha(){return `<div class="welcome fade">
  <div><div class="brand">Jiu-Jitsu<span>&amp; Judô</span></div><p class="mut mt12">Escolha sua modalidade</p></div>
  <div class="choose">
   <button class="mod-card jj" onclick="escolherJJ()"><img src="${MODS.jj.logo}" alt="Logo Jiu-Jitsu"><div><b>Jiu-Jitsu</b><small>Professor Renan ou Professora Cleyciane</small></div></button>
   <button class="mod-card judo" onclick="escolher('judo')"><img src="${MODS.judo.logo}" alt="Logo Judô"><div><b>Judô</b><small>Prof. ${MODS.judo.prof}</small></div></button>
  </div><div></div></div>`}
function escolherJJ(){openSheet(`<h3>Jiu-Jitsu</h3><p class="mut">Qual é o seu professor?</p><div class="mt12">
  ${['jj','jj2'].map(k=>`<button class="li" onclick="closeSheet();escolher('${k}')"><img src="${MODS[k].logo}" style="width:40px;height:40px;object-fit:contain" alt=""><div class="grow">${MODS[k].turma}<small>${esc(MODS[k].titulo)}</small></div>${ic('chev')}</button>`).join('')}</div>`)}
function escolher(m){S.mod=m;LS.set('mod',m);if(S.sess&&S.ctx){act(decide)}else go({scr:'entrada'})}
function vEntrada(){const m=MODS[S.mod];return `<div class="welcome fade">
  <div><img class="biglogo" src="${m.logo}" alt=""><div class="h1" style="font-size:44px">${m.nome}</div><p class="mut mt8">${m.turma?(S.mod==='jj2'?'Turma da ':'Turma do ')+m.turma+'<br>':''}Responsável: ${esc(m.titulo)}</p></div>
  <div style="margin-top:34px;display:flex;flex-direction:column;gap:10px">
   <button class="btn" onclick="go({scr:'login'})">${ic('user')}Entrar</button>
   <button class="btn ghost" onclick="go({scr:'cadastro',cad:{}})">${ic('file')}Criar conta e fazer matrícula</button>
   <button class="back" style="justify-content:center;margin-top:8px" onclick="go({scr:'escolha'})">${ic('swap')}Trocar modalidade</button>
  </div></div>`}
function vLogin(){const m=MODS[S.mod];return `<div class="wrap fade" style="padding-top:calc(20px + env(safe-area-inset-top))">
  <button class="back" onclick="go({scr:'entrada'})">${ic('back')}Voltar</button>
  <div style="text-align:center"><img class="biglogo" style="width:130px;height:120px" src="${m.logo}" alt=""><div class="h1">Entrar</div></div>
  <form onsubmit="event.preventDefault();entrar()">
  <label class="lbl">E-mail</label><input class="in" id="l_email" type="email" autocomplete="email" inputmode="email" placeholder="seu@email.com">
  <label class="lbl">Senha</label><input class="in" id="l_senha" type="password" autocomplete="current-password" placeholder="••••••••">
  <button class="btn mt16" type="submit">Entrar</button></form>
  <div style="text-align:center" class="mt12"><button class="link" onclick="esqueci()">Esqueci minha senha</button></div>
  <div style="text-align:center"><button class="link" onclick="go({scr:'cadastro',cad:{}})">Ainda não tenho conta</button></div>
  ${DESK()?`<div class="info mt16" style="text-align:left">${ic('shield')}<span><b>Computador da academia?</b> Se o navegador perguntar se quer salvar a senha, escolha <b>Não</b>. Ao terminar, toque em <b>Sair da conta</b>. Depois de 10 minutos parado, o app sai sozinho.</span></div>`:''}</div>`}
function entrar(){const e=$('#l_email').value.trim(),s=$('#l_senha').value;if(!e||!s){toast('Preencha e-mail e senha',true);return}
  act(async()=>{const r=await q(sb.auth.signInWithPassword({email:e,password:s}));S.sess=r.session;await entrarNoApp()})}
function esqueci(){const e=($('#l_email')||{}).value;openSheet(`<h3>Recuperar senha</h3><p class="mut">Enviaremos um link para criar uma nova senha.</p>
  <label class="lbl">E-mail</label><input class="in" id="r_email" type="email" value="${esc(e||'')}"><button class="btn mt16" onclick="enviarReset()">Enviar link</button>`)}
function enviarReset(){const e=$('#r_email').value.trim();if(!e)return;act(async()=>{await q(sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname}));closeSheet();toast('Link enviado! Veja seu e-mail.')})}
function vNovaSenha(){return `<div class="wrap fade" style="padding-top:calc(30px + env(safe-area-inset-top))"><div class="h1">${S.forcarSenha?'Crie sua senha':'Nova senha'}</div>
  ${S.forcarSenha?`<p class="mut mt8">Você entrou com uma senha temporária enviada pelo professor. Crie agora uma senha só sua.</p>`:''}
  <label class="lbl">Digite a nova senha</label><input class="in" id="n_s1" type="password" autocomplete="new-password"><label class="lbl">Repita a senha</label><input class="in" id="n_s2" type="password" autocomplete="new-password">
  <button class="btn mt16" onclick="salvarSenha()">Salvar nova senha</button>${S.forcarSenha?`<div style="text-align:center" class="mt12"><button class="link" onclick="sair()">Sair</button></div>`:''}</div>`}
function salvarSenha(){const a=$('#n_s1').value,b=$('#n_s2').value;if(a.length<6){toast('A senha precisa ter pelo menos 6 caracteres',true);return}if(a!==b){toast('As senhas não são iguais',true);return}
  act(async()=>{const r=await q(sb.auth.updateUser({password:a,data:{trocar_senha:false}}));if(r&&r.user&&S.sess)S.sess.user=r.user;S.forcarSenha=false;toast('Senha alterada!');history.replaceState(null,'',location.pathname);await entrarNoApp()})}
function vCadastro(){const c=S.cad;return `<div class="wrap fade" style="padding-top:calc(20px + env(safe-area-inset-top))">
  <button class="back" onclick="go({scr:S.sess?'semvinculo':'entrada'})">${ic('back')}Voltar</button>
  <div class="h1">Criar conta</div><p class="mut mt8">Use os dados de quem vai usar o app. Para aluno menor de idade, normalmente é o responsável.</p>
  <form onsubmit="event.preventDefault();criarConta()">
  <label class="lbl">Seu nome completo</label><input class="in" id="c_nome" autocomplete="name" value="${esc(c.nome||'')}">
  <label class="lbl">E-mail</label><input class="in" id="c_email" type="email" autocomplete="email" inputmode="email" value="${esc(c.email||'')}">
  <label class="lbl">Crie uma senha (mínimo 6 caracteres)</label><input class="in" id="c_senha" type="password" autocomplete="new-password">
  <button class="btn mt16" type="submit">Criar conta</button></form>
  <div style="text-align:center" class="mt12"><button class="link" onclick="go({scr:'login'})">Já tenho conta</button></div></div>`}
function criarConta(){const nome=$('#c_nome').value.trim(),email=$('#c_email').value.trim(),senha=$('#c_senha').value;S.cad={nome,email};
  if(!nome||!email||!senha){toast('Preencha todos os campos',true);return}if(senha.length<6){toast('A senha precisa ter pelo menos 6 caracteres',true);return}
  act(async()=>{const r=await q(sb.auth.signUp({email,password:senha,options:{data:{nome},emailRedirectTo:location.origin+location.pathname}}));
    if(r.session){S.sess=r.session;await entrarNoApp()}else{S.scr='confirmeEmail';render()}})}
function vConfirmeEmail(){return `<div class="center"><div class="okbig">${ic('check')}</div><div class="h1">Confirme seu e-mail</div><p class="mut mt12">Enviamos um link para <b>${esc(S.cad.email||'seu e-mail')}</b>. Toque nele e depois volte aqui para entrar e concluir a matrícula.</p><button class="btn mt16" style="max-width:260px" onclick="go({scr:'login'})">Ir para o login</button></div>`}
function vSemVinculo(){const m=MODS[S.mod];const outros=contextos();const nome=S.ctx&&S.ctx.perfil.nome;return `<div class="welcome fade">
  <div><img class="biglogo" style="width:150px;height:140px" src="${m.logo}" alt=""><div class="h1">Olá${nome?', '+esc(first(nome)):''}!</div><p class="mut mt12">Você ainda não tem matrícula no ${m.nome}.</p></div>
  <div style="margin-top:30px;display:flex;flex-direction:column;gap:10px">
   <button class="btn" onclick="iniciarMat()">${ic('file')}Fazer matrícula no ${m.nome}</button>
   ${outros.map(o=>`<button class="btn ghost" onclick="trocarPara('${o.mod}','${o.id||''}')">${ic('swap')}Ir para ${o.label}</button>`).join('')}
   <button class="btn ghost" onclick="go({scr:'escolha'})">${ic('swap')}Trocar modalidade</button>
   <button class="link mt8" onclick="sair()">Sair da conta</button></div></div>`}
function vAguardando(){const m=MODS[S.mod];const outros=contextos();return `<div class="welcome fade"><div class="okbig" style="background:linear-gradient(135deg,#d99a00,#f5b400);box-shadow:0 0 50px rgba(245,180,0,.4)">${ic('file')}</div>
  <div class="h1">Matrícula enviada</div><p class="mut mt12">Aguardando aprovação do Prof. ${m.prof}. Assim que for aprovada, o app libera tudo para você.</p>
  <div style="margin-top:30px;display:flex;flex-direction:column;gap:10px"><button class="btn" onclick="act(entrarNoApp)">${ic('refresh')}Verificar de novo</button>
  <button class="btn ghost" onclick="iniciarMat()">${ic('plus')}Matricular outra pessoa</button>
  ${outros.map(o=>`<button class="btn ghost" onclick="trocarPara('${o.mod}','${o.id||''}')">${ic('swap')}Ir para ${o.label}</button>`).join('')}
  <button class="link mt8" onclick="sair()">Sair da conta</button></div></div>`}
async function sair(){closeSheet();await removerNotif();try{await sb.auth.signOut()}catch(e){}S={...S,sess:null,ctx:null,role:null,aluno:null,tab:null,sub:null,D:{},scr:S.mod?'entrada':'escolha'};render()}
function trocarPara(mod,id){closeSheet();S.mod=mod;if(id)LS.set('aluno_'+mod,id);act(decide)}

/* ---------- matrícula ---------- */
function iniciarMat(){const nome=S.ctx&&S.ctx.perfil.nome;S.mat={step:1,d:{nome:''},titular:nome};S.scr='mat';render();
  act(async()=>{const r=await q(sb.rpc('contrato_publico',{p_mod:S.mod}));S.mat.contrato=(r&&r[0])||{texto:'',versao:1}})}
function vMat(){const m=S.mat,d=m.d,mod=MODS[S.mod];const menor=d.idade!=null&&d.idade<18;const total=menor?3:2;const pos=m.step===3?total:m.step===2?2:1;let body='';
  if(m.step===1)body=`<div class="h1">Matrícula — ${mod.nome}</div><p class="mut mt8">Dados de quem vai treinar. O professor aprova depois.</p>
   <div class="radio mt12"><button class="${d.outro?'':'on'}" onclick="S.mat.d.outro=false;S.mat.d.nome=S.mat.titular||'';render(true)">Para mim</button><button class="${d.outro?'on':''}" onclick="S.mat.d.outro=true;S.mat.d.nome='';render(true)">Para filho(a) / outra pessoa</button></div>
   <label class="lbl">Nome completo do aluno</label><input class="in" id="f_nome" value="${esc(d.outro?d.nome:(d.nome||m.titular||''))}">
   <label class="lbl">Data de nascimento</label><input class="in" id="f_nasc" type="date" value="${esc(d.nasc||'')}" max="${hoje()}">
   <label class="lbl">CPF do aluno</label><input class="in" id="f_cpf" inputmode="numeric" value="${esc(d.cpf||'')}" placeholder="000.000.000-00">
   <label class="lbl">WhatsApp</label><input class="in" id="f_tel" inputmode="tel" value="${esc(d.tel||'')}" placeholder="(91) 90000-0000">
   <p class="mut tiny mt8">Se o aluno for menor de idade, CPF e WhatsApp dele são opcionais. Os do responsável são pedidos no próximo passo.</p>
   <button class="btn mt16" onclick="matNext()">Continuar</button>`;
  if(m.step===2)body=`<div class="h1">Responsável</div><p class="mut mt8">${esc(first(d.nome))} tem ${d.idade} anos. O responsável aceita o contrato e, normalmente, fica com o acesso ao app.</p>
   <label class="lbl">Nome do responsável</label><input class="in" id="f_resp" value="${esc(d.resp||(d.outro?m.titular||'':''))}">
   <label class="lbl">Parentesco</label><select class="in" id="f_par">${['Mãe','Pai','Avó / Avô','Tio / Tia','Outro'].map(x=>`<option ${d.par===x?'selected':''}>${x}</option>`).join('')}</select>
   <label class="lbl">CPF do responsável</label><input class="in" id="f_rcpf" inputmode="numeric" value="${esc(d.rcpf||'')}" placeholder="000.000.000-00">
   <label class="lbl">WhatsApp do responsável</label><input class="in" id="f_rtel" inputmode="tel" value="${esc(d.rtel||'')}" placeholder="(91) 90000-0000">
   <button class="btn mt16" onclick="matNext()">Continuar</button>`;
  if(m.step===3)body=`<div class="h1">Contrato</div><p class="mut mt8">Leia com atenção antes de aceitar.</p>
   <div class="contract mt12 ctr-txt">${m.contrato?esc(m.contrato.texto):'<div class="spin"></div>'}</div>
   <label class="chk"><input type="checkbox" id="f_ace"><span>Li e aceito o contrato${menor?` como responsável de ${esc(first(d.nome))}`:''}. Ficarão registrados nome, data e hora do aceite.</span></label>
   <button class="btn mt16" onclick="matEnviar()">Enviar matrícula</button>`;
  return `<div class="wrap fade" style="padding-top:calc(20px + env(safe-area-inset-top))"><button class="back" onclick="matBack()">${ic('back')}Voltar</button>
   <div class="steps">${Array.from({length:total},(_,i)=>`<i class="${i<pos?'on':''}"></i>`).join('')}</div>${body}</div>`}
function matNext(){const m=S.mat,d=m.d;
  if(m.step===1){d.nome=$('#f_nome').value.trim();d.nasc=$('#f_nasc').value;d.tel=$('#f_tel').value.trim();d.cpf=$('#f_cpf').value.trim();
    if(!d.nome||!d.nasc){toast('Preencha nome e data de nascimento',true);return}d.idade=idade(d.nasc);if(d.idade<0||d.idade>110){toast('Confira a data de nascimento',true);return}
    if(d.idade>=18&&!d.cpf){toast('Informe o CPF',true);return}if(d.cpf&&!cpfValido(d.cpf)){toast('CPF inválido. Confira os números.',true);return}
    if(d.idade>=18&&!d.tel){toast('Informe o WhatsApp',true);return}m.step=d.idade<18?2:3}
  else if(m.step===2){d.resp=$('#f_resp').value.trim();d.par=$('#f_par').value;d.rtel=$('#f_rtel').value.trim();d.rcpf=$('#f_rcpf').value.trim();if(!d.resp){toast('Informe o nome do responsável',true);return}
    if(!cpfValido(d.rcpf)){toast('CPF do responsável inválido. Confira os números.',true);return}if(!d.rtel){toast('Informe o WhatsApp do responsável',true);return}m.step=3}
  render()}
function matBack(){const m=S.mat;if(m.step===1){go({scr:S.ctx&&S.ctx.alunos.some(a=>a.modalidade===S.mod&&a.status==='pendente')?'aguardando':'semvinculo'});return}m.step=m.step===3&&m.d.idade<18?2:1;render()}
function matEnviar(){if(!$('#f_ace').checked){toast('É preciso aceitar o contrato',true);return}const d=S.mat.d;
  act(async()=>{const id=await q(sb.rpc('solicitar_matricula',{p_mod:S.mod,p_nome:d.nome,p_nascimento:d.nasc,p_telefone:d.tel||null,p_resp_nome:d.resp||null,p_resp_parentesco:d.par||null,p_resp_telefone:d.rtel||null}));
    const menor=d.idade<18;if(id)await qs(sb.rpc('salvar_dados',{p_aluno:id,p_nome:d.nome,p_nascimento:d.nasc,p_telefone:d.tel||null,p_cpf:soDig(d.cpf)||null,p_resp_nome:menor?d.resp:null,p_resp_telefone:menor?(d.rtel||null):null,p_resp_cpf:menor?soDig(d.rcpf):null}),null);
    await loadCtx();S.scr='aguardando';render();toast('Matrícula enviada!')})}

/* ---------- casca do app ---------- */
function vApp(){const isAl=S.role==='aluno';const cbl=contratoBloq();const blq=!cbl&&bloqueado();if(cbl)S.tab='contrato';else if(blq)S.tab='mensal';const nl=isAl?naoLidos().length:0;
  const tabs=cbl?[['contrato','Contrato','file']]:blq?[['mensal','Mensalidade','card']]:isAl?[['inicio','Início','home'],['treinos','Treinos','calendar'],['ranking','Ranking','trophy'],['mensal','Mensalidade','card'],['perfil','Perfil','user']]
   :[['painel','Painel','grid'],['chamada','Chamada','check'],['publicar','Publicar','camera'],['comps','Competições','medal']].concat(S.role==='resp'?[['gestao','Gestão','users']]:[]);
  const fn=(isAl?{inicio:aInicio,treinos:aTreinos,ranking:vRanking,mensal:aMensal,perfil:aPerfil,contrato:aContratoBloq}:{painel:pPainel,chamada:pChamada,publicar:pPublicar,comps:pComps,gestao:pGestao})[S.tab]||(isAl?aInicio:pPainel);
  let body;try{body=fn()}catch(e){console.error(e);body=`<div class="empty">Erro ao montar a tela: ${esc(e.message)}</div>`}
  const marca=`<div class="nav-brand desk"><img src="${MODS[S.mod].logo}" alt=""><div><b>${MODS[S.mod].nome}</b><small>${MODS[S.mod].turma||MODS[S.mod].titulo}</small></div></div>`;
  return topbar()+`<main class="wrap fade${isAl?' al':''}">${body}</main><nav class="nav">${marca}${tabs.map(t=>`<button class="${S.tab===t[0]?'on':''}" onclick="go({tab:'${t[0]}',sub:null})">${ic(t[2])}<span>${t[1]}</span>${t[0]==='inicio'&&nl?`<i class="nbadge">${nl}</i>`:''}</button>`).join('')}<button class="nav-sair desk" onclick="sair()">${ic('logout')}<span>Sair da conta</span></button></nav>`}
function topbar(){const m=MODS[S.mod],isAl=S.role==='aluno';const ctx=contextos();const alMod=isAl?S.ctx.alunos.filter(a=>a.modalidade===S.mod&&a.status==='ativo'):[];
  const sw=ctx.length>1||alMod.length>1?`<button class="swap" onclick="trocaSheet()">${ic('swap')}Trocar</button>`:'';
  return `<header class="topbar"><img src="${m.logo}" class="tlogo" alt=""><div class="tt"><b>${m.nome}</b><small>${m.turma?m.turma+' · ':''}${isAl?(alMod.length>1?esc(first(S.aluno.nome)):'Área do aluno'):S.role==='resp'?rotResp(S.mod):'Professor auxiliar'}</small></div>${sw}<button class="avatar" onclick="${isAl?(bloqueado()?'contaAlunoSheet()':"go({tab:'perfil',sub:null})"):'contaSheet()'}">${initials(isAl?S.aluno.nome:S.pname)}</button></header>`}
function trocaSheet(){const c=S.ctx;const l=[];
  c.papeis.forEach(p=>l.push([p.modalidade,'',nomeMod(p.modalidade),p.papel==='resp'?rotResp(p.modalidade):'Professor auxiliar']));
  c.alunos.filter(a=>a.status==='ativo'&&!c.papeis.some(p=>p.modalidade===a.modalidade)).forEach(a=>l.push([a.modalidade,a.id,nomeMod(a.modalidade),'Aluno: '+a.nome]));
  openSheet(`<h3>Trocar perfil</h3><p class="mut">Escolha onde quer entrar.</p><div class="mt12">${l.map(x=>{const on=x[0]===S.mod&&(!x[1]||(S.aluno&&S.aluno.id===x[1]));
   return `<button class="li" style="${on?'border-color:var(--acc)':''}" onclick="trocarPara('${x[0]}','${x[1]}')"><img src="${MODS[x[0]].logo}" style="width:34px;height:34px;object-fit:contain" alt=""><div class="grow">${x[2]}<small>${esc(x[3])}</small></div>${on?'<span class="badge b-ok">Atual</span>':ic('chev')}</button>`}).join('')}</div>
   <button class="btn ghost mt12" onclick="closeSheet();go({scr:'escolha'})">${ic('plus')}Matrícula em outra modalidade</button>`)}
function contaAlunoSheet(){const c=S.ctx;const outros=c.papeis.length+c.alunos.filter(a=>a.status==='ativo').length>1;
  openSheet(`<h3>${esc(S.aluno.nome)}</h3><p class="mut">${MODS[S.mod].nome}<br>${esc(S.sess.user.email)}</p>${outros?`<button class="btn ghost mt12" onclick="trocaSheet()">${ic('swap')}Trocar perfil</button>`:''}<div class="mt12" style="display:grid;gap:8px"><button class="btn ghost" onclick="emailSheet()">${ic('user')}Trocar e-mail de acesso</button><button class="btn ghost" onclick="senhaSheet()">${ic('shield')}Trocar senha</button></div><div class="mt12"><button class="btn danger" onclick="sair()">${ic('logout')}Sair da conta</button></div>`)}
function contaSheet(){openSheet(`<h3>${esc(S.pname)}</h3><p class="mut">${S.role==='resp'?rotResp(S.mod):'Professor auxiliar'} • ${nomeMod(S.mod)}<br>${esc(S.sess.user.email)}</p>
  <div class="mt12" style="display:grid;gap:8px"><button class="btn ghost" onclick="emailSheet()">${ic('user')}Trocar e-mail de acesso</button><button class="btn ghost" onclick="senhaSheet()">${ic('shield')}Trocar senha</button></div>${instalarCard()}<div class="mt16"><button class="btn danger" onclick="sair()">${ic('logout')}Sair da conta</button></div>`)}
function emailSheet(){openSheet(`<h3>Trocar e-mail de acesso</h3><p class="mut">E-mail atual: <b style="color:#fff">${esc(S.sess.user.email)}</b><br>O novo e-mail passa a ser usado para entrar no app. Ele não precisa receber mensagens, mas anote para não esquecer.</p>
  <label class="lbl">Novo e-mail</label><input class="in" id="em_novo" type="email" autocapitalize="none" autocorrect="off" placeholder="nome@exemplo.com">
  <label class="lbl">Sua senha atual</label><input class="in" id="em_senha" type="password" autocomplete="current-password">
  <button class="btn mt16" onclick="trocarEmail()">${ic('check')}Trocar e-mail</button><button class="btn ghost mt8" onclick="closeSheet()">Cancelar</button>`)}
function trocarEmail(){const novo=($('#em_novo').value||'').trim().toLowerCase(),senha=$('#em_senha').value||'';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(novo))return toast('Digite um e-mail válido',true);if(!senha)return toast('Digite a sua senha atual',true);
  act(async()=>{const r=await sb.functions.invoke('senha',{body:{acao:'trocar_email',novo_email:novo,senha_atual:senha}});
    if(r.error){let msg=r.error.message;try{const b=await r.error.context.json();msg=b.erro||msg}catch(e){}throw new Error(msg)}
    if(!r.data||!r.data.ok)throw new Error((r.data&&r.data.erro)||'Não foi possível trocar o e-mail.');
    try{const {data}=await sb.auth.refreshSession();if(data&&data.session)S.sess=data.session}catch(e){}
    if(S.sess&&S.sess.user)S.sess.user.email=novo;if(S.ctx&&S.ctx.perfil)S.ctx.perfil.email=novo;closeSheet();render(true);toast('E-mail trocado. Use '+novo+' para entrar.')})}
function senhaSheet(){openSheet(`<h3>Trocar senha</h3><p class="mut">Escolha uma senha nova com pelo menos 6 caracteres.</p>
  <label class="lbl">Nova senha</label><input class="in" id="sn_1" type="password" autocomplete="new-password">
  <label class="lbl">Repita a nova senha</label><input class="in" id="sn_2" type="password" autocomplete="new-password">
  <button class="btn mt16" onclick="trocarMinhaSenha()">${ic('check')}Trocar senha</button><button class="btn ghost mt8" onclick="closeSheet()">Cancelar</button>`)}
function trocarMinhaSenha(){const a=$('#sn_1').value||'',b=$('#sn_2').value||'';if(a.length<6)return toast('A senha precisa ter pelo menos 6 caracteres',true);if(a!==b)return toast('As senhas não são iguais',true);
  act(async()=>{const {error}=await sb.auth.updateUser({password:a});if(error)throw new Error(/same|different/i.test(error.message)?'A nova senha precisa ser diferente da atual':error.message);closeSheet();toast('Senha trocada')})}
let deferredPrompt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e});
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function instalarCard(){if(standalone())return '';const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  return `<div class="card mt12"><div class="row">${ic('download')}<b>Instalar no celular</b></div><p class="mut mt8" style="font-size:13px">${deferredPrompt?'Toque no botão para instalar o app.':ios?'No Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início".':'No menu do navegador (⋮), toque em "Instalar app" ou "Adicionar à tela inicial".'}</p>${deferredPrompt?`<button class="btn sm mt8" onclick="instalar()">Instalar app</button>`:''}</div>`}
async function instalar(){if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;closeSheet()}

/* ---------- notificações no celular ---------- */
const ios=()=>/iphone|ipad|ipod/i.test(navigator.userAgent);
const pushOk=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
function notifEstado(){if(!pushOk())return ios()&&!standalone()?'instalar':'sem-suporte';if(Notification.permission==='denied')return 'bloqueado';
  return Notification.permission==='granted'&&LS.get('notif')==='on'?'on':'off'}
function b64ToU8(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s);return Uint8Array.from(b,c=>c.charCodeAt(0))}
async function inscreverPush(){const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64ToU8(CFG.VAPID_PUBLIC)});
  const j=sub.toJSON();await q(sb.rpc('salvar_inscricao',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth}));return j.endpoint}
function ativarNotif(){const e=notifEstado();
  if(e==='instalar'){toast('No iPhone, primeiro instale o app: Compartilhar → Adicionar à Tela de Início.',true);return}
  if(e==='sem-suporte'){toast('Este navegador não aceita notificações.',true);return}
  if(e==='bloqueado'){toast('As notificações estão bloqueadas. Libere nas configurações do celular.',true);return}
  act(async()=>{const perm=await Notification.requestPermission();if(perm!=='granted'){toast('Você não permitiu as notificações.',true);return}
    await inscreverPush();LS.set('notif','on');render(true);toast('Notificações ativadas!');
    try{await sb.functions.invoke('notificar',{body:{acao:'teste'}})}catch(e){}})}
async function sincronizarNotif(){try{if(notifEstado()==='on')await inscreverPush()}catch(e){console.error('notif',e)}}
async function removerNotif(){try{if(!pushOk())return;const reg=await navigator.serviceWorker.getRegistration();const sub=reg&&await reg.pushManager.getSubscription();
  if(sub)await sb.rpc('remover_inscricao',{p_endpoint:sub.endpoint})}catch(e){}}
function notifCard(){if(DESK())return '';const e=notifEstado();if(e==='on'||e==='sem-suporte')return '';
  const txt={off:S.role==='resp'?'Ative para ser avisado quando um aluno pedir o link do cartão ou informar um pagamento.':'Ative para receber no celular os avisos da academia e os lembretes de mensalidade.',instalar:'No iPhone, as notificações funcionam com o app instalado: toque em Compartilhar → "Adicionar à Tela de Início" e abra o app pelo ícone.',bloqueado:'As notificações estão bloqueadas para este app. Libere nas configurações do celular.'}[e];
  return `<div class="card mt12"><div class="row">${ic('bell')}<b>Avisos no celular</b></div><p class="mut mt8" style="font-size:13px">${txt}</p>${e==='off'?`<button class="btn sm mt8" onclick="ativarNotif()">${ic('bell')}Ativar notificações</button>`:''}</div>`}

/* ---------- ALUNO ---------- */
function rankRows(r){return (r||[]).map(x=>({a:{id:x.aluno_id,nome:x.nome},pts:x.pts,ouros:x.ouros,comps:x.comps,freq:x.freq}))}
function aInicio(){const D=S.D,a=S.aluno,mi=D.mi;const rc=ordComp(rankRows(D.rank)),rf=ordFreq(rankRows(D.rank));const pc=rc.findIndex(s=>s.a.id===a.id),pf=rf.findIndex(s=>s.a.id===a.id);
  const ac=ordComp(rankRows(D.rankAnt))[0],af=ordFreq(rankRows(D.rankAnt))[0];const temAnt=ac||af;
  const kc=temAnt?ac:rc[0],kf=temAnt?af:rf[0];const presMes=(D.pres||[]).filter(x=>x>=mi).length;
  const mrow=(D.mens||[]).find(x=>x.competencia===mi);const st=statusMens(mrow,D.cfg);const atrA=(D.mens||[]).filter(x=>x.competencia<mi&&x.status!=='pago'&&!x.informado_em);
  return `<div class="hello"><small>Bem-vindo de volta</small><h1 class="h1">Olá, ${esc(first(a.nome))}</h1></div>
  ${!contratoOk(a,D.cfg)?`<button class="warnbox" onclick="go({tab:'perfil',sub:'contrato'})">${ic('alert')}<span><b>Contrato aguardando seu aceite.</b><br>${prazoContrato(a)?`Toque para ler e aceitar até <b>${dataCurta(prazoContrato(a))}</b>. Depois disso, o app fica bloqueado.`:'Toque para ler e aceitar.'}</span></button>`:''}
  ${checkinCard()}
  ${faltaDados()?`<button class="warnbox" onclick="go({tab:'perfil',sub:'dados'})">${ic('user')}<span><b>Complete seu cadastro</b><br>Falta ${faltaDados()}. Toque para preencher.</span></button>`:''}
  ${!DESK()&&notifEstado()==='off'&&LS.get('notif_banner2')!=='x'?`<div class="warnbox" style="border-color:rgba(255,255,255,.15);background:var(--card)">${ic('bell')}<span style="flex:1"><b>Receba os avisos no celular</b><br>Avisos da academia e lembretes de mensalidade.<br><button class="btn sm mt8" onclick="ativarNotif()">Ativar</button> <button class="link" onclick="LS.set('notif_banner2','x');render(true)">Agora não</button></span></div>`:''}
  ${atrA.length?`<button class="warnbox" style="border-color:rgba(255,90,90,.45);background:rgba(255,90,90,.08)" onclick="go({tab:'mensal'})">${ic('alert')}<span><b>${atrA.length} mensalidade${atrA.length>1?'s':''} em atraso (${atrA.map(x=>nomeMes(x.competencia).toLowerCase()).join(', ')}).</b><br>Total ${money(atrA.reduce((t,x)=>t+Number(x.valor),0))}. Toque para pagar.</span></button>`:''}
  ${mrow&&st!=='pago'&&!mrow.informado_em?`<button class="warnbox" onclick="go({tab:'mensal'})">${ic('money')}<span><b>Mensalidade de ${nomeMes(mi).toLowerCase()} ${st==='atrasado'?'atrasada':'em aberto'}.</b><br>${D.sit&&D.sit.bloqueio_ativo&&st!=='atrasado'?`Pague até ${br(prazoMens(mrow,D.cfg)).slice(0,5)} para o app não ser bloqueado.`:'Toque para pagar por Pix ou cartão.'}</span></button>`:''}
  ${mrow&&mrow.link_pagamento&&st!=='pago'&&!mrow.informado_em?`<button class="warnbox" style="border-color:rgba(46,204,113,.4);background:rgba(46,204,113,.08)" onclick="go({tab:'mensal'})">${ic('card')}<span><b>Seu link de pagamento chegou.</b><br>Toque para pagar no cartão.</span></button>`:''}
  ${feedCard(D.feed)}
  <div class="sec-t">Avisos ${naoLidos().length?`<span class="cnt">${naoLidos().length} novo${naoLidos().length>1?'s':''}</span>`:''}</div>
  <div>${D.avisos.length?[...naoLidos(),...D.avisos.filter(v=>!naoLidos().includes(v)).slice(0,Math.max(0,5-naoLidos().length))].map(v=>{const nov=naoLidos().includes(v);return `<div class="aviso" ${nov?'style="border-color:var(--acc)"':''}>${ic('bell')}<div style="flex:1"><p>${esc(v.texto)}</p><small>${esc(v.autor_nome||'')} • ${quando(v.criado_em)}</small>
    ${nov?`<div class="mt8"><button class="btn sm" style="width:auto;padding:6px 14px" onclick="marcarLido(${v.id})">${ic('check')}Li</button></div>`:(D.lidos&&D.lidos.has(v.id)?`<small style="display:block;color:var(--ok);margin-top:4px">✓ Lido</small>`:'')}</div></div>`}).join(''):'<div class="empty">Nenhum aviso no momento.</div>'}</div>
  <div class="sec-t">Reis do Tatame <small class="mut">${temAnt?nomeMes(D.ant):nomeMes(mi)+' • parcial'}</small></div>
  <div class="kings">${kc?kingCard('Competição',kc.a.nome,`${kc.pts} pts • ${kc.ouros} ouro${kc.ouros!==1?'s':''}`):kingVazio('Competição')}${kf?kingCard('Frequência',kf.a.nome,kf.freq+' treinos'):kingVazio('Frequência')}</div>
  <button class="race card" onclick="go({tab:'ranking'})"><div><span class="tag live"><i class="dot"></i>Disputa de ${nomeMes(mi).toLowerCase()}</span><p>${pf>=0?`Você está em <b>${pf+1}º</b> na Frequência`:'Treine para entrar no ranking de Frequência'}${pc>=0?` e em <b>${pc+1}º</b> na Competição`:''}.</p></div>${ic('chev')}</button>
  <div class="stats3"><div class="stat acc"><b>${presMes}</b><small>Treinos no mês</small></div><div class="stat"><b style="font-size:${BELTS[S.mod][a.faixa][0].length>9?14:20}px;padding-top:6px;line-height:1.15">${BELTS[S.mod][a.faixa][0]}</b><small>Faixa atual</small></div><div class="stat"><b style="font-size:20px;padding-top:6px;color:${st==='pago'?'var(--ok)':st==='pendente'||(mrow&&mrow.informado_em)?'var(--warn)':'var(--bad)'}">${st==='pago'?'Em dia':mrow&&mrow.informado_em?'Informada':st==='pendente'?'Pendente':'Atrasada'}</b><small>Mensalidade</small></div></div>`}
function aTreinos(){const D=S.D,mi=D.mi;const pres=D.pres||[];const y=+mi.slice(0,4),m=+mi.slice(5,7);const dias=new Date(y,m,0).getDate();const off=new Date(y,m-1,1).getDay();const h=hoje();
  let cal=['D','S','T','Q','Q','S','S'].map(w=>`<div class="wd">${w}</div>`).join('')+'<div></div>'.repeat(off);
  for(let d=1;d<=dias;d++){const ds=`${mi.slice(0,8)}${pad(d)}`;cal+=`<div class="d tr ${pres.includes(ds)?'pr':''} ${ds===h?'today':''} ${ds>h?'fut':''}">${d}</div>`}
  const cnt=s=>pres.filter(x=>x>=s&&x<addMes(s,1)).length;const n=cnt(mi);
  return `<div class="hello"><small>${nomeMes(mi)} de ${y}</small><h1 class="h1">Minha frequência</h1></div>
  <div class="card"><div class="ch-count">${n}</div><small class="mut">treino${n!==1?'s':''} neste mês</small></div>
  <div class="card mt12"><div class="cal">${cal}</div><div class="legend"><span><i style="background:var(--acc)"></i>Presente</span><span><i style="outline:2px solid #fff;outline-offset:-2px"></i>Hoje</span></div></div>
  <div class="stats3"><div class="stat acc"><b>${n}</b><small>${nomeMes(mi)}</small></div><div class="stat"><b>${cnt(D.ant)}</b><small>${nomeMes(D.ant)}</small></div><div class="stat"><b>${cnt(addMes(mi,-2))}</b><small>${nomeMes(addMes(mi,-2))}</small></div></div>`}
function vRanking(){const D=S.D,k=S.rk;const list=k==='comp'?ordComp(rankRows(D.rank)):ordFreq(rankRows(D.rank));const meId=S.role==='aluno'?S.aluno.id:null;
  const val=s=>k==='comp'?`${s.pts} pts`:`${s.freq} treino${s.freq!==1?'s':''}`;
  const sub=s=>k==='comp'?`${s.ouros} ouro${s.ouros!==1?'s':''} • ${s.comps} comp.`:`${s.comps} comp.`;
  const same=(x,y)=>k==='comp'?x.pts===y.pts:x.freq===y.freq;const top=[list[1],list[0],list[2]];
  const pod=top.map((s,i)=>s?`<div class="pod p${[2,1,3][i]}"><div class="av">${i===1?crown():''}${initials(s.a.nome)}</div><div class="nm">${esc(s.a.nome.split(' ').slice(0,2).join(' '))}</div><div class="val">${val(s)}</div><div class="blk">${[2,1,3][i]}</div></div>`:'<div></div>').join('');
  const rows=list.map((s,i)=>{const prev=list[i-1];let note=`<small>${sub(s)}</small>`;if(prev&&same(prev,s)){const w=tieWhy(prev,s,k);note=`<small class="tie">${w?`Empate com ${esc(first(prev.a.nome))} — desempate: ${w}`:`Empatado com ${esc(first(prev.a.nome))} em todos os critérios`}</small>`}
    return `<div class="rk ${s.a.id===meId?'me':''}"><div class="pos">${i+1}</div><div class="av" style="width:34px;height:34px;font-size:11px">${initials(s.a.nome)}</div><div class="nm">${esc(s.a.nome)}${s.a.id===meId?' (você)':''}${note}</div><div class="vl">${val(s)}</div></div>`}).join('');
  const hist=[[D.ant,D.rankAnt]].map(([mes,r])=>{const c=ordComp(rankRows(r))[0],f=ordFreq(rankRows(r))[0];return c||f?`<div class="li"><div style="color:var(--gold)">${ic('crown')}</div><div class="grow">${nomeMes(mes)}<small>Competição: ${c?esc(c.a.nome):'—'} • Frequência: ${f?esc(f.a.nome):'—'}</small></div></div>`:''}).join('');
  return `<div class="hello"><small>Disputa de ${nomeMes(D.mi).toLowerCase()} • parcial</small><h1 class="h1">Rei do Tatame</h1></div>
  <div class="seg"><button class="${k==='comp'?'on':''}" onclick="go({rk:'comp'})">Competição</button><button class="${k==='freq'?'on':''}" onclick="go({rk:'freq'})">Frequência</button></div>
  ${list.length?`<div class="podium">${pod}</div><div>${rows}</div>`:`<div class="empty mt16">${k==='comp'?'Nenhum resultado de competição confirmado neste mês ainda.':'Nenhuma presença registrada neste mês ainda.'}</div>`}
  <div class="card mt16 rules"><b>Como funciona</b>${k==='comp'?`<div class="pts"><div><b>3</b>Ouro</div><div><b>2</b>Prata</div><div><b>1</b>Bronze</div><div><b>1</b>Particip.</div></div><ol class="mt8"><li>Mais pontos no mês</li><li>Desempate: mais ouros</li><li>Depois: mais competições</li><li>Por último: mais treinos</li></ol><p class="mut tiny mt8">Só contam resultados confirmados pelo professor.</p>`:`<ol class="mt8"><li>Mais presenças nos treinos do mês</li><li>Desempate: mais competições no mês</li></ol>`}</div>
  ${hist?`<div class="sec-t">Campeões anteriores</div>${hist}`:''}`}
function pagarMesSheet(mid){const r=(S.D.mens||[]).find(x=>x.id===mid);if(!r)return;openSheet(`<h3>Mensalidade de ${mesAno(r.competencia).toLowerCase()}</h3><p class="mut">${money(r.valor)} • ${statusMens(r,S.D.cfg)==='atrasado'?'<b style="color:#ff7a7a">atrasada</b>':'em aberto'}</p>${pagarBloco(r)}`)}
function pagarBloco(row){const D=S.D,pix=D.pix;
  if(row&&row.informado_em)return `<div class="info" style="border-style:solid;border-color:rgba(245,180,0,.4)">${ic('clock')}<span><b>Pagamento informado</b> (${esc(row.informado_metodo||'')}) em ${dataHora(row.informado_em)}.<br>Aguardando o professor confirmar o recebimento.</span></div>`;
  let h='';
  if(online()&&row)return `<div class="card mt12" style="border-color:var(--acc)"><div class="row">${ic('card')}<b>Pagar pelo app</b></div>
    <p class="mut mt8" style="font-size:13px">Pix ou cartão de crédito. A confirmação é automática${S.D.sit&&S.D.sit.bloqueio_ativo?' e o app é liberado na hora':''}.</p>
    <button class="btn mt12" onclick="pagarOnline(${row.id})">${ic('money')}Pagar ${money(row.valor)}</button>
    <p class="mut tiny mt8">Abre a página segura da InfinitePay. Depois de pagar, volte para o app.</p></div>
    <button class="link mt12" style="width:100%" onclick="jaPaguei(${row.id})">Já paguei de outro jeito</button>
    <div class="info">${ic('info')}<span>Também é possível pagar em espécie ao professor responsável, que registra no app.</span></div>`;
  if(pix&&pix.pix_chave)h+=`<div class="card mt12"><div class="row">${ic('money')}<b>Pagar com Pix</b></div>
    <p class="mut mt8" style="font-size:13px">Chave Pix (${/^\d{11}$/.test(pix.pix_chave)?'CPF':'chave'}): <b style="color:#fff">${esc(fmtChave(pix.pix_chave))}</b><br>Favorecido: <b style="color:#fff">${esc(pix.pix_nome||'')}</b></p>
    ${row?`<button class="btn mt12" onclick="copiarPix(${row.id})">${ic('copy')}Copiar Pix copia e cola (${money(row.valor)})</button>`:''}
    <button class="btn ghost sm mt8" style="width:100%" onclick="copiar('${esc(pix.pix_chave)}','Chave Pix copiada!')">Copiar só a chave</button>
    <p class="mut tiny mt8">No app do seu banco, escolha Pix → "Pix copia e cola" e cole o código. O valor já vai preenchido.</p></div>`;
  if(row)h+=`<div class="card mt12"><div class="row">${ic('card')}<b>Pagar com cartão de crédito</b></div>
    ${row.link_pagamento?`<p class="mut mt8" style="font-size:13px">O professor enviou o seu link de pagamento.</p><a class="btn mt8" style="text-decoration:none" href="${esc(row.link_pagamento)}" target="_blank" rel="noopener">${ic('card')}Abrir link de pagamento</a>`
    :row.link_solicitado_em?`<p class="mut mt8" style="font-size:13px">Link solicitado em ${dataHora(row.link_solicitado_em)}. Assim que o professor enviar, ele aparece aqui.</p>`
    :`<p class="mut mt8" style="font-size:13px">Peça o link e o professor envia aqui no app.</p><button class="btn ghost mt8" onclick="pedirLink(${row.id})">${ic('link')}Solicitar link de pagamento</button>`}</div>`;
  if(row)h+=`<button class="btn ok mt12" onclick="jaPaguei(${row.id})">${ic('check')}Já paguei</button>`;
  h+=`<div class="info">${ic('info')}<span>Também é possível pagar em espécie ao professor responsável, que registra no app.</span></div>`;
  return h}
function aMensal(){const D=S.D,a=S.aluno,cfg=D.cfg||{dia_vencimento:10};const mi=D.mi;const row=(D.mens||[]).find(x=>x.competencia===mi);const st=statusMens(row,cfg);
  const label={pago:'Em dia',pendente:'Pendente',atrasado:'Atrasada'}[st];const hist=(D.mens||[]).filter(x=>x.competencia!==mi);
  const atr=hist.filter(x=>x.status!=='pago'&&x.competencia<mi),totAtr=atr.reduce((t,x)=>t+Number(x.valor),0);
  const blq=bloqueado(),inf=(D.mens||[]).some(x=>x.status!=='pago'&&x.informado_em);
  return `<div class="hello"><small>${MODS[S.mod].nome}</small><h1 class="h1">Mensalidade</h1></div>
  ${blq?`<div class="card" style="border-color:rgba(255,90,90,.5);background:rgba(255,90,90,.08);margin-bottom:12px"><div class="row">${ic('shield')}<b style="font-size:16px">App bloqueado</b></div><p class="mt8" style="font-size:14px">${inf?'Você informou o pagamento. O app é liberado assim que o professor confirmar o recebimento.':(online()?'Sua mensalidade está atrasada. Pague abaixo pelo app e ele é liberado na hora.':'Sua mensalidade está atrasada. Faça o pagamento abaixo e toque em <b>Já paguei</b>. O app é liberado assim que o professor confirmar.')}</p></div>`:''}
  ${!blq&&D.sit&&D.sit.bloqueio_ativo&&row&&st==='pendente'?`<div class="info" style="margin:0 0 12px">${ic('info')}<span>Pague até <b>${br(prazoMens(row,cfg))}</b>. Depois disso, o app fica bloqueado até ${online()?'a mensalidade ser paga':'o professor confirmar o pagamento'}.</span></div>`:''}
  <div class="paycard ${st}"><span class="st" style="color:${st==='pago'?'#4ee28a':st==='pendente'?'#ffcc3d':'#ff7a7a'}">${label}</span><div class="big">${row?money(row.valor):'—'}</div><small class="mut">${nomeMes(mi)}/${mi.slice(0,4)} • vencimento ${pad(cfg.dia_vencimento)}/${mi.slice(5,7)}</small>
  ${!row?`<p class="mut tiny mt8">O valor aparece aqui assim que o professor gerar a mensalidade do mês.</p>`:''}
  ${st==='pago'?`<p class="mt12" style="font-size:14px">Pago${row.metodo?' via <b>'+row.metodo+'</b>':''}${row.pago_em?' em '+br(row.pago_em.slice(0,10)):''}.</p>`:''}</div>
  ${atr.length?`<div class="card mt12" style="border-color:rgba(255,90,90,.4);background:rgba(255,90,90,.06)"><div class="row">${ic('alert')}<b>${atr.length} mensalidade${atr.length>1?'s':''} em atraso</b></div><p class="mut mt8" style="font-size:13px">Total: <b style="color:#ff7a7a">${money(totAtr)}</b>. Toque em cada mês para pagar.</p>
    <div class="gap8 mt8" style="flex-wrap:wrap">${atr.map(h=>`<button class="btn sm ${h.informado_em?'ghost':'danger'}" style="flex:0 0 auto" onclick="pagarMesSheet(${h.id})">${abrev(h.competencia)} • ${money(h.valor)}${h.informado_em?' • informado':''}</button>`).join('')}</div></div>`:''}
  ${st!=='pago'?pagarBloco(row):''}
  ${(D.mens||[]).length?`<div class="sec-t">Todos os meses</div>${(D.mens||[]).map(h=>`<div class="li" ${h.status!=='pago'?`onclick="pagarMesSheet(${h.id})" style="cursor:pointer"`:''}><div class="grow">${nomeMes(h.competencia)}/${h.competencia.slice(0,4)}<small>${h.status==='pago'?'Pago'+(h.metodo?' via '+h.metodo:'')+(h.pago_em?' em '+br(h.pago_em.slice(0,10)):''):money(h.valor)}</small></div>${h.status==='pago'?'<span class="badge b-ok">Pago</span>':h.informado_em?'<span class="badge b-warn">Informado</span>':payBadge(statusMens(h,cfg))}</div>`).join('')}`:''}`}
/* Pix copia e cola (BR Code do Banco Central) */
function tlv(id,v){v=String(v);return id+String(v.length).padStart(2,'0')+v}
function crc16(t){let c=0xFFFF;for(let i=0;i<t.length;i++){c^=t.charCodeAt(i)<<8;for(let j=0;j<8;j++){c=(c&0x8000)?((c<<1)^0x1021):(c<<1);c&=0xFFFF}}return c.toString(16).toUpperCase().padStart(4,'0')}
const semAcento=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ]/g,'').trim().toUpperCase();
function pixCopiaCola({chave,nome,cidade,valor,txid}){let p=tlv('00','01')+tlv('26',tlv('00','br.gov.bcb.pix')+tlv('01',chave));
  p+=tlv('52','0000')+tlv('53','986')+(valor?tlv('54',Number(valor).toFixed(2)):'')+tlv('58','BR')+tlv('59',semAcento(nome).slice(0,25)||'RECEBEDOR')+tlv('60',semAcento(cidade).slice(0,15)||'BELEM');
  p+=tlv('62',tlv('05',(String(txid||'').replace(/[^A-Za-z0-9]/g,'').slice(0,25))||'***'))+'6304';return p+crc16(p)}
const fmtChave=k=>/^\d{11}$/.test(k)?k.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4'):/^\d{14}$/.test(k)?k.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,'$1.$2.$3/$4-$5'):k;
async function copiar(txt,ok){try{await navigator.clipboard.writeText(txt);toast(ok)}catch(e){const t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand('copy');toast(ok)}catch(_){toast('Não deu para copiar. Segure o texto para copiar.',true)}t.remove()}}
function copiarPix(mid){const D=S.D,m=(D.mens||[]).find(x=>x.id===mid);if(!D.pix||!D.pix.pix_chave)return;
  copiar(pixCopiaCola({chave:D.pix.pix_chave,nome:D.pix.pix_nome,cidade:D.pix.pix_cidade,valor:m?m.valor:null,txid:m?('MEN'+m.id):''}),'Código Pix copiado! Cole no app do seu banco.')}
function avisar(tipo,mid){try{sb.functions.invoke('notificar',{body:{acao:'aviso',tipo,mensalidade_id:mid}})}catch(e){}}
function pedirLink(mid){closeSheet();act(async()=>{await q(sb.rpc('solicitar_link_cartao',{p_mensalidade:mid}));avisar('link_pedido',mid);await loadData();render(true);toast('Pedido enviado! O professor vai mandar o link aqui no app.')})}
function jaPaguei(mid){openSheet(`<h3>Já paguei</h3><p class="mut">Avise o professor para ele confirmar o recebimento.</p>
  <label class="lbl">Como você pagou?</label><div class="radio" id="jp_m">${['Pix','Cartão'].map((x,i)=>`<button class="${i===0?'on':''}" onclick="document.querySelectorAll('#jp_m button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${x}</button>`).join('')}</div>
  <button class="btn ok mt16" onclick="informarPag(${mid})">${ic('check')}Avisar o professor</button>`)}
function informarPag(mid){const met=$('#jp_m .on').textContent;act(async()=>{await q(sb.rpc('informar_pagamento',{p_mensalidade:mid,p_metodo:met}));avisar('pago_informado',mid);closeSheet();await loadData();render(true);toast('Pronto! O professor vai confirmar o recebimento.')})}
function marcarLido(id){act(async()=>{await q(sb.rpc('marcar_aviso_lido',{p_aviso:id,p_aluno:S.aluno.id}));S.D.lidos.add(id);render(true);toast('Leitura confirmada')})}
function faltaDados(){const a=S.aluno,p=S.D.priv||{};if(!a)return '';const menor=idade(a.nascimento)!=null&&idade(a.nascimento)<18;
  if(menor)return p.resp_cpf?'':'o CPF do responsável';return p.cpf?(a.telefone?'':'o WhatsApp'):'o CPF'}
function familia(){const a=S.aluno;if(!a)return [];const l=((S.ctx&&S.ctx.alunos)||[]).filter(x=>x.modalidade===S.mod&&x.status==='ativo').map(x=>x.id===a.id?a:x);return l.some(x=>x.id===a.id)?l:[a,...l]}
const familiaIds=()=>familia().map(x=>x.id);
function fazerCheckin(vai,tid,aid,manter){act(async()=>{await q(sb.rpc('fazer_checkin',{p_aluno:aid||S.aluno.id,p_vai:vai,...(tid?{p_turma:tid}:{})}));if(!manter)S.ckEdit=null;await loadData();render(true);if(!manter)toast(vai?'Presença confirmada. Bom treino!':'Tudo bem, até a próxima!')})}
function checkinTodos(tid,ids){act(async()=>{for(const id of ids)await q(sb.rpc('fazer_checkin',{p_aluno:id,p_vai:true,p_turma:tid}));S.ckEdit=null;await loadData();render(true);toast('Presença confirmada. Bom treino!')})}
function checkinCard(){const D=S.D,dia=dataExt(hoje()).split(',')[0],T=D.turmas||[],w=dowDe(hoje()),eu=S.aluno;
  const conf=n=>`${n} aluno${n!==1?'s':''} confirmado${n!==1?'s':''}`;
  const cartao=(t,ck,sub,rod,aid)=>`<div class="card" style="margin-bottom:12px;border-color:${ck?(ck.vai?'rgba(46,204,113,.4)':'rgba(255,255,255,.12)'):'var(--acc)'}"><div class="row" style="justify-content:space-between"><div><small class="mut">${sub}</small><div style="font-weight:800;font-size:16px;margin-top:2px">${ck?(ck.vai?'Presença confirmada no treino de hoje':'Avisou que não vai hoje'):(aid&&aid!==eu.id?'Vai treinar hoje?':'Você vai treinar hoje?')}</div></div>${ck&&ck.vai?`<div class="medal" style="background:var(--ok);color:#fff">${ic('check')}</div>`:''}</div>
  <div class="gap8 mt12"><button class="btn sm ${ck&&ck.vai?'ok':ck?'ghost':''}" style="flex:1" onclick="fazerCheckin(true${t?','+t.id:''}${aid?`,'${aid}'`:''})">${ic('check')}Vou</button><button class="btn sm ${ck&&!ck.vai?'danger':'ghost'}" style="flex:1" onclick="fazerCheckin(false${t?','+t.id:''}${aid?`,'${aid}'`:''})">${ic('x')}Não vou</button></div>
  <p class="mut tiny mt8">${rod}</p></div>`;
  if(!T.length)return cartao(null,D.ck,`Check-in • ${esc(dia)}`,conf(D.ckN||0)+' para hoje');  // professor sem turmas cadastradas: como antes
  const at=T.filter(t=>t.ativa);
  if(!(D.minhas||[]).length&&at.length>1)return `<div class="card" style="margin-bottom:12px;border-color:var(--acc)"><small class="mut">Check-in</small><div style="font-weight:800;font-size:16px;margin-top:2px">Qual é a sua turma?</div>
    <div class="mt12" style="display:grid;gap:8px">${at.map(t=>`<button class="btn sm ghost" onclick="escolherTurma(${t.id})">${esc(t.nome)} • ${horarioTxt(t)}</button>`).join('')}</div>
    <p class="mut tiny mt8">Você escolhe uma vez. Para mudar depois, fale com o professor.</p></div>`;
  // treinos de hoje da família (o aluno e irmãos na mesma conta)
  const g=new Map();for(const x of familia())for(const t of turmasHoje(x)){if(!g.has(t.id))g.set(t.id,{t,mem:[]});g.get(t.id).mem.push(x)}
  const grupos=[...g.values()].sort((p,q)=>hDia(p.t,w).i.localeCompare(hDia(q.t,w).i));if(!grupos.length)return '';  // dia sem treino: não aparece
  const varios=grupos.length>1,cks=D.cks||[];
  const ckDe=(x,t)=>cks.find(c=>c.aluno_id===x.id&&c.turma_id===t.id)||(!varios&&x.id===eu.id?cks.find(c=>c.aluno_id===x.id&&!c.turma_id):null)||null;
  const nm=x=>esc(first(x.nome)),mudar=t=>`<button class="link" style="font-size:13px" onclick="S.ckEdit=${t.id};render(true)">Mudar</button>`;
  return grupos.map(({t,mem})=>{const h=hDia(t,w).i,aberto=ckAberto(t,w),tn=varios?` (${esc(t.nome)})`:'',ed=S.ckEdit===t.id&&aberto;
    if(mem.length===1){const x=mem[0],ck=ckDe(x,t),outro=x.id!==eu.id,quem=outro?nm(x)+' vai':'Você vai',quemN=outro?nm(x)+' não vai':'Você não vai';
      if(ck&&!ed){
        if(ck.vai)return `<div class="card" style="margin-bottom:12px;border-color:rgba(46,204,113,.45)"><div class="row" style="justify-content:space-between"><b style="font-size:16px;color:var(--ok);display:flex;align-items:center;gap:6px">${ic('check')}${quem} hoje às ${h}${tn}</b>${aberto?mudar(t):''}</div></div>`;
        return aberto?`<div class="card" style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><b style="font-size:16px;color:var(--mut);display:flex;align-items:center;gap:6px">${ic('x')}${quemN} hoje${tn}</b>${mudar(t)}</div></div>`:'';
      }
      if(!aberto)return '';  // passou do prazo (1 hora antes do treino)
      return cartao(t,ck,`Check-in${outro?' de '+nm(x):''} • ${esc(dia)} • ${varios?esc(t.nome)+' às':'treino às'} ${h}`,`Check-in até <b style="color:#fff">${prazoCk(t,w)}</b> • ${conf((D.ckNT||{})[t.id]||0)}`,outro?x.id:null)}
    // dois ou mais irmãos no mesmo treino: um quadrado só
    const vao=mem.filter(x=>{const c=ckDe(x,t);return c&&c.vai}),nao=mem.filter(x=>{const c=ckDe(x,t);return c&&!c.vai}),todos=vao.length+nao.length===mem.length;
    if((todos&&!ed)||!aberto){if(!vao.length&&!aberto)return '';
      const lv=vao.length?`<b style="font-size:16px;color:var(--ok);display:flex;align-items:center;gap:6px">${ic('check')}${eJunta(vao.map(nm))} ${vao.length>1?'vão':'vai'} hoje às ${h}${tn}</b>`:'';
      const ln=aberto&&nao.length?`<b style="font-size:16px;color:var(--mut);display:flex;align-items:center;gap:6px">${ic('x')}${eJunta(nao.map(nm))} não ${nao.length>1?'vão':'vai'}${vao.length?'':' hoje'+tn}</b>`:'';
      return `<div class="card" style="margin-bottom:12px;${vao.length?'border-color:rgba(46,204,113,.45)':''}"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px"><div style="display:grid;gap:6px">${lv}${ln}</div>${aberto?mudar(t):''}</div></div>`}
    return `<div class="card" style="margin-bottom:12px;border-color:var(--acc)"><small class="mut">Check-in • ${esc(dia)} • ${varios?esc(t.nome)+' às':'treino às'} ${h}</small><div style="font-weight:800;font-size:16px;margin-top:2px">Quem vai treinar hoje?</div>
      ${mem.map(x=>{const c=ckDe(x,t);return `<div class="row" style="justify-content:space-between;gap:8px;margin-top:10px"><div class="row" style="gap:10px;min-width:0"><div class="av" style="width:34px;height:34px;font-size:12px;flex:none">${initials(x.nome)}</div><b style="font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${nm(x)}</b></div><div class="gap8" style="flex:none"><button class="btn sm ${c&&c.vai?'ok':'ghost'}" style="width:auto;padding:0 16px;height:38px;min-height:38px" onclick="fazerCheckin(true,${t.id},'${x.id}',1)">Vou</button><button class="btn sm ${c&&!c.vai?'danger':'ghost'}" style="width:auto;padding:0 16px;height:38px;min-height:38px" onclick="fazerCheckin(false,${t.id},'${x.id}',1)">Não vou</button></div></div>`}).join('')}
      <button class="btn sm mt12" style="width:100%" onclick="checkinTodos(${t.id},[${mem.map(x=>`'${x.id}'`).join(',')}])">${ic('check')}Todos vão</button>
      <p class="mut tiny mt8">Check-in até <b style="color:#fff">${prazoCk(t,w)}</b> • ${conf((D.ckNT||{})[t.id]||0)}${ed?` • <button class="link" style="font-size:12px" onclick="S.ckEdit=null;render(true)">Pronto</button>`:''}</p></div>`}).join('')}
// ---------- Turmas e horários ----------
const DSEM=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],DSEML=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const hm=t=>String(t||'').slice(0,5);
const dowDe=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).getDay()};
const ordDias=d=>[...d].map(Number).sort((a,b)=>((a+6)%7)-((b+6)%7));
const eJunta=l=>l.length>1?l.slice(0,-1).join(', ')+' e '+l[l.length-1]:(l[0]||'');
const hDia=(t,w)=>{const h=(t.horarios||{})[w];return h&&h.i?{i:hm(h.i),f:hm(h.f)}:{i:hm(t.inicio),f:hm(t.fim)}};
function linhasTurma(t){const g=[];for(const d of ordDias(t.dias)){const h=hDia(t,d);const x=g.find(y=>y.i===h.i&&y.f===h.f);if(x)x.dias.push(d);else g.push({...h,dias:[d]})}return g}
const horarioTxt=t=>linhasTurma(t).map(l=>`${eJunta(l.dias.map(d=>DSEM[d]))} ${l.i}`).join(' • ');
function turmasDe(a,D){D=D||S.D;const T=D.turmas||[];if(!a)return [];const ids=S.role==='aluno'?((D.minhasPor||{})[a.id]||(S.aluno&&a.id===S.aluno.id?D.minhas:null)||[]):(D.at||[]).filter(x=>x.aluno_id===a.id).map(x=>x.turma_id);
  if(ids.length)return T.filter(t=>ids.includes(t.id));const at=T.filter(t=>t.ativa);return at.length===1?[at[0]]:[]}
const temTurmaPropria=a=>(S.D.at||[]).some(x=>x.aluno_id===a.id);
const minDe=h=>{const [a,b]=hm(h).split(':').map(Number);return a*60+b};
const prazoCk=(t,w)=>{const m=minDe(hDia(t,w).i)-60;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const ckAberto=(t,w)=>{const n=new Date();return n.getHours()*60+n.getMinutes()<=minDe(hDia(t,w).i)-60};
function turmasDia(d){const w=dowDe(d);return (S.D.turmas||[]).filter(t=>t.ativa&&t.dias.includes(w)).sort((x,y)=>hDia(x,w).i.localeCompare(hDia(y,w).i))}
function turmasHoje(a,D){D=D||S.D;const w=dowDe(hoje());return turmasDe(a,D).filter(t=>t.ativa&&t.dias.includes(w)).sort((x,y)=>hDia(x,w).i.localeCompare(hDia(y,w).i))}
function escolherTurma(id){act(async()=>{await q(sb.rpc('escolher_turma',{p_aluno:S.aluno.id,p_turma:id}));await loadData();render(true);toast('Turma escolhida')})}
const online=()=>!!(S.D.cfg&&S.D.cfg.infinitepay_handle);
function pagarOnline(mid){act(async()=>{const r=await sb.functions.invoke('pagamento',{body:{aluno_id:S.aluno.id,mensalidade_id:mid||null}});
  if(r.error){let msg=r.error.message;try{const b=await r.error.context.json();msg=b.erro||msg}catch(e){}throw new Error(msg)}
  const d=r.data||{};if(!d.url)throw new Error(d.erro||'Não foi possível abrir o pagamento.');
  LS.set('pagando',JSON.stringify({mid:mid||null,t:Date.now()}));toast('Abrindo a InfinitePay...');setTimeout(()=>{location.href=d.url},300)})}
// voltou da InfinitePay (janela fechada): atualiza a mensalidade e libera o app
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible'||S.scr!=='app'||!S.aluno)return;
  let p=null;try{p=JSON.parse(LS.get('pagando')||'null')}catch(e){}if(!p||Date.now()-p.t>2*3600e3){LS.set('pagando',null);return}
  act(async()=>{await loadData();const m=p.mid?(S.D.mens||[]).find(x=>x.id===p.mid):null;
    if(m&&m.status==='pago'){LS.set('pagando',null);closeSheet();toast('Pagamento confirmado! Obrigado.')}render(true)})});
function aPerfil(){if(S.sub)return backBar('Perfil')+({grad:aGrad,comp:aComp,contrato:aContrato,redes:aRedes,dados:aDados}[S.sub]||aGrad)();
  const a=S.aluno,D=S.D;const pend=(D.comps||[]).filter(c=>c.status==='pendente').length;const ok=contratoOk(a,D.cfg);const ctx=contextos();
  return `<div class="card prof-h"><div class="av">${initials(a.nome)}</div><h2>${esc(a.nome)}</h2><small class="mut">${MODS[S.mod].nome}${a.aluno_desde?' • aluno desde '+br(a.aluno_desde).slice(3):''}</small>${belt(S.mod,a.faixa,a.grau,230)}<b>${faixaNome(S.mod,a.faixa,a.grau)}</b>
  ${a.resp_nome?`<p class="mut tiny mt8">Responsável: ${esc(a.resp_nome)} • Acesso ao app: ${a.acesso==='responsavel'?'responsável':'próprio aluno'}</p>`:''}</div>
  <div class="menu mt12">
   <button class="li" onclick="go({sub:'dados'})">${ic('user')}<div class="grow">Meus dados<small>Nome, CPF, nascimento e WhatsApp</small></div>${faltaDados()?'<span class="badge b-warn">Incompleto</span>':''}${ic('chev')}</button>
   <button class="li" onclick="go({sub:'grad'})">${ic('belt')}<div class="grow">Minha graduação<small>${faixaNome(S.mod,a.faixa,a.grau)}</small></div>${ic('chev')}</button>
   <button class="li" onclick="go({sub:'comp'})">${ic('medal')}<div class="grow">Minhas competições<small>Resultados e envio de novos</small></div>${pend?`<span class="badge b-warn">${pend} aguardando</span>`:''}${ic('chev')}</button>
   <button class="li" onclick="go({sub:'contrato'})">${ic('file')}<div class="grow">Contrato<small>${ok?'Aceito em '+dataHora(a.contrato_aceito_em):'Aguardando seu aceite'}</small></div>${ok?'':'<span class="badge b-warn">Pendente</span>'}${ic('chev')}</button>
   <button class="li" onclick="go({sub:'redes'})">${ic('link')}<div class="grow">Redes sociais<small>Academia e professores</small></div>${ic('chev')}</button>
   ${ctx.length>1||S.ctx.alunos.filter(x=>x.modalidade===S.mod&&x.status==='ativo').length>1?`<button class="li" onclick="trocaSheet()">${ic('swap')}<div class="grow">Trocar perfil<small>Outra modalidade ou outro aluno</small></div>${ic('chev')}</button>`:''}
   <button class="li" onclick="go({scr:'escolha'})">${ic('plus')}<div class="grow">Matrícula em outra modalidade</div>${ic('chev')}</button>
   <button class="li" onclick="sair()">${ic('logout')}<div class="grow">Sair<small>${esc(S.sess.user.email)}</small></div></button>
  </div>${notifCard()}${notifEstado()==='on'?`<div class="li mt12">${ic('bell')}<div class="grow">Notificações ativadas<small>Você recebe os avisos da academia e de mensalidade</small></div><span class="badge b-ok">Ativas</span></div>`:''}${instalarCard()}`}
// formulário de dados pessoais (aluno e professor usam o mesmo)
function formDados(a,p){p=p||{};const menor=idade(a.nascimento)!=null&&idade(a.nascimento)<18;const temResp=menor||!!a.resp_nome;
  return `<label class="lbl">Nome completo do aluno</label><input class="in" id="d_nome" autocomplete="name" value="${esc(a.nome||'')}">
  <label class="lbl">CPF do aluno${menor?' (se tiver)':''}</label><input class="in" id="d_cpf" inputmode="numeric" placeholder="000.000.000-00" value="${esc(fmtCpf(p.cpf||''))}">
  <label class="lbl">Data de nascimento</label><input class="in" id="d_nasc" type="date" max="${hoje()}" value="${esc(a.nascimento||'')}">
  <label class="lbl">WhatsApp${menor?' do aluno (se tiver)':''}</label><input class="in" id="d_tel" inputmode="tel" placeholder="(91) 90000-0000" value="${esc(a.telefone||'')}">
  ${temResp?`<div class="sec-t" style="margin-top:18px">Responsável</div>
  <label class="lbl" style="margin-top:0">Nome do responsável</label><input class="in" id="d_rnome" value="${esc(a.resp_nome||'')}">
  <label class="lbl">CPF do responsável</label><input class="in" id="d_rcpf" inputmode="numeric" placeholder="000.000.000-00" value="${esc(fmtCpf(p.resp_cpf||''))}">
  <label class="lbl">WhatsApp do responsável</label><input class="in" id="d_rtel" inputmode="tel" placeholder="(91) 90000-0000" value="${esc(a.resp_telefone||'')}">`:''}`}
function lerDados(id){const v=k=>(($('#'+k)||{}).value||'').trim();const d={p_aluno:id,p_nome:v('d_nome'),p_nascimento:v('d_nasc'),p_telefone:v('d_tel')||null,p_cpf:soDig(v('d_cpf'))||null,
  p_resp_nome:v('d_rnome')||null,p_resp_telefone:v('d_rtel')||null,p_resp_cpf:soDig(v('d_rcpf'))||null};
  if(!d.p_nome||!d.p_nascimento){toast('Preencha nome e data de nascimento',true);return null}
  const menor=idade(d.p_nascimento)<18;
  if(d.p_cpf&&!cpfValido(d.p_cpf)){toast('CPF do aluno inválido. Confira os números.',true);return null}
  if(!menor&&!d.p_cpf){toast('Informe o CPF',true);return null}
  if(!menor&&!d.p_telefone){toast('Informe o WhatsApp',true);return null}
  if(menor&&$('#d_rnome')){if(!d.p_resp_nome){toast('Informe o nome do responsável',true);return null}if(!d.p_resp_cpf||!cpfValido(d.p_resp_cpf)){toast('CPF do responsável inválido. Confira os números.',true);return null}}
  if(d.p_resp_cpf&&!cpfValido(d.p_resp_cpf)){toast('CPF do responsável inválido. Confira os números.',true);return null}
  return d}
function aDados(){const a=S.aluno;return `<div class="h1 mt8">Meus dados</div><p class="mut mt8">Confira e corrija se algo estiver errado. Só você e o professor responsável veem estes dados.</p>
  ${formDados(a,S.D.priv)}<label class="lbl">E-mail de acesso</label><input class="in" value="${esc(S.sess.user.email)}" disabled style="opacity:.6">
  <button class="btn mt16" onclick="salvarMeusDados()">${ic('check')}Salvar</button>`}
function salvarMeusDados(){const d=lerDados(S.aluno.id);if(!d)return;act(async()=>{await q(sb.rpc('salvar_dados',d));await loadData();S.sub=null;render(true);toast('Dados salvos')})}
function aGrad(){const a=S.aluno,g=S.D.grads||[];return `<div class="card prof-h"><small class="mut">Faixa atual</small>${belt(S.mod,a.faixa,a.grau,260)}<h2>${faixaNome(S.mod,a.faixa,a.grau)}</h2></div>
  <div class="sec-t">Histórico</div>${g.length?`<div class="card"><div class="tl">${[...g].reverse().map(h=>`<div><b>${faixaNome(S.mod,h.faixa,h.grau)}</b><br><small>${br(h.data)}</small></div>`).join('')}</div>`:'<div class="empty">Sem histórico ainda.</div>'}
  <div class="info">${ic('info')}<span>A graduação é atualizada somente pelo professor responsável.</span></div>`}
function compRow(c,nome){const [n,cls,t]=COL[c.colocacao];return `<div class="li"><div class="medal ${cls}">${t}</div><div class="grow">${nome?esc(nome):esc(c.evento)}<small>${nome?esc(c.evento)+' • ':''}${c.categoria?esc(c.categoria)+' • ':''}${brCurto(c.data)}</small></div>${c.status==='confirmado'?`<span class="badge b-ok">${n}</span>`:'<span class="badge b-warn">Aguardando</span>'}</div>`}
function aComp(){const l=S.D.comps||[];return `<div class="h1 mt8">Minhas competições</div><button class="btn mt12" onclick="compSheet(false)">${ic('plus')}Enviar resultado</button>
  <div class="mt12 cols">${l.length?l.map(c=>compRow(c)).join(''):'<div class="empty">Nenhuma competição registrada.</div>'}</div>
  <div class="info">${ic('info')}<span>Resultados enviados por você ficam "Aguardando" até um professor confirmar. Só depois contam no ranking.</span></div>`}
function aContratoBloq(){return `<div class="warnbox mt8" style="border-color:rgba(255,90,90,.45);background:rgba(255,90,90,.08)">${ic('alert')}<span><b>App bloqueado até aceitar o contrato.</b><br>O prazo de 15 dias para aceitar a nova versão terminou. Leia e aceite abaixo para liberar o app.</span></div>`+aContrato()}
function aContrato(){const a=S.aluno,cfg=S.D.cfg;const ok=contratoOk(a,cfg);return `<div class="h1 mt8">Contrato</div><div class="contract mt12 ctr-txt">${esc(cfg?cfg.contrato_texto:'')}</div>
  ${ok?`<div class="info" style="border-style:solid;border-color:rgba(46,204,113,.35)">${ic('check')}<span>Aceito por <b>${esc(a.contrato_aceito_por)}</b> em ${dataHora(a.contrato_aceito_em)}.</span></div>`
  :`${a.contrato_aceito_em?`<div class="info">${ic('info')}<span>O contrato foi atualizado. Leia e aceite a nova versão${prazoContrato(a)?` até <b>${dataCurta(prazoContrato(a))}</b>`:''}.</span></div>`:''}<label class="chk"><input type="checkbox" id="f_ace"><span>Li e aceito o contrato${a.acesso==='responsavel'&&a.resp_nome?' como responsável':''}.</span></label><button class="btn mt12" onclick="aceitar()">Aceitar contrato</button>`}`}
function aceitar(){if(!$('#f_ace').checked){toast('Marque "Li e aceito" para continuar',true);return}act(async()=>{await q(sb.rpc('aceitar_contrato',{p_aluno:S.aluno.id}));const era=S.tab==='contrato';await loadData();if(era&&!contratoBloq())S.tab='inicio';render(true);toast('Contrato aceito')})}
function aRedes(){return `<div class="h1 mt8">Redes sociais</div><p class="mut mt8">Os links serão adicionados em breve.</p>
  <div class="mt12">${[['insta','Instagram da academia'],['insta','Instagram — '+MODS[S.mod].titulo],['chat','WhatsApp da academia'],['play','YouTube']].map(r=>`<div class="li">${ic(r[0])}<div class="grow">${esc(r[1])}<small>Em breve</small></div></div>`).join('')}</div>`}
function compSheet(isProf){const al=isProf?(S.D.alunos||[]).filter(a=>a.status==='ativo'):[];if(isProf&&!al.length){toast('Nenhum aluno ativo ainda',true);return}
  openSheet(`<h3>${isProf?'Lançar resultado':'Enviar resultado'}</h3><p class="mut">${isProf?'Entra direto no ranking.':'O professor precisa confirmar.'}</p>
  ${isProf?`<label class="lbl">Aluno</label><select class="in" id="k_al">${al.map(a=>`<option value="${a.id}">${esc(a.nome)}</option>`).join('')}</select>`:''}
  <label class="lbl">Competição</label><input class="in" id="k_ev" placeholder="Ex.: Copa Regional">
  <div class="gap8"><div style="flex:1"><label class="lbl">Data</label><input class="in" id="k_dt" type="date" value="${hoje()}" max="${hoje()}"></div><div style="flex:1"><label class="lbl">Colocação</label><select class="in" id="k_col"><option value="1">Ouro (1º)</option><option value="2">Prata (2º)</option><option value="3">Bronze (3º)</option><option value="0">Participação</option></select></div></div>
  <label class="lbl">Categoria (opcional)</label><input class="in" id="k_cat" placeholder="Ex.: Adulto -73kg">
  <button class="btn mt16" onclick="salvarComp(${isProf})">${isProf?'Lançar resultado':'Enviar para o professor'}</button>`)}
function salvarComp(isProf){const ev=$('#k_ev').value.trim(),dt=$('#k_dt').value;if(!ev||!dt){toast('Informe competição e data',true);return}
  const row={aluno_id:isProf?$('#k_al').value:S.aluno.id,modalidade:S.mod,evento:ev,data:dt,categoria:$('#k_cat').value.trim()||null,colocacao:+$('#k_col').value,status:isProf?'confirmado':'pendente'};
  if(isProf)row.confirmado_por=uid();
  act(async()=>{await q(sb.from('competicoes').insert(row));closeSheet();await loadData();render(true);toast(isProf?'Resultado lançado':'Enviado! Aguardando confirmação')})}

/* ---------- PROFESSOR ---------- */
const valorDe=id=>(S.D.valores||[]).find(v=>v.aluno_id===id);
const precoPadrao=()=>Number((S.D.cfg||{}).preco||0);
const ativos=()=>(S.D.alunos||[]).filter(a=>a.status==='ativo');
const nomeAluno=id=>{const a=(S.D.alunos||[]).find(x=>x.id===id);return a?a.nome:'—'};
function pPainel(){if(S.sub==='ranking')return backBar('Painel')+vRanking();
  const D=S.D,resp=S.role==='resp',h=hoje();const at=ativos();const presHoje=(D.pres||[]).filter(p=>p.data===h).length;const ckVai=(D.ck||[]).filter(c=>c.data===h&&c.vai).length;
  const pedidos=resp?[...(D.atr||[]),...(D.mens||[])].filter(x=>x.status!=='pago'&&(x.informado_em||(x.link_solicitado_em&&!x.link_pagamento))).length:0;const pend=(D.comps||[]).filter(c=>c.status==='pendente').length;
  const mats=(D.alunos||[]).filter(a=>a.status==='pendente').length;const aberto=(D.mens||[]).filter(x=>x.status!=='pago').length+(D.atr||[]).length;
  const rc=ordComp(rankRows(D.rank)),rf=ordFreq(rankRows(D.rank));
  return `<div class="hello"><small>${dataExt(h)}</small><h1 class="h1">Olá, ${resp?'Prof. ':''}${esc(first(S.pname))}</h1></div>
  <div class="grid2"><div class="stat acc"><b>${at.length}</b><small>Alunos ativos</small></div><div class="stat"><b>${presHoje||ckVai}</b><small>${presHoje?'Presentes hoje':'Confirmaram presença hoje'}</small></div>
  <div class="stat"><b style="color:${pend?'var(--warn)':''}">${pend}</b><small>Resultados p/ confirmar</small></div>
  ${resp?`<div class="stat"><b style="color:${aberto?'var(--bad)':''}">${aberto}</b><small>Mensalidades em aberto</small></div>`:`<div class="stat"><b>${D.avisos.length}</b><small>Avisos ativos</small></div>`}</div>
  ${pedidos?`<button class="li mt12" style="border-color:var(--warn)" onclick="go({tab:'gestao',sub:'fin'})">${ic('money')}<div class="grow">${pedidos} pedido${pedidos>1?'s':''} de pagamento<small>Links do cartão e pagamentos para confirmar</small></div><span class="cnt">${pedidos}</span></button>`:''}
  ${resp&&mats?`<button class="li mt12" onclick="go({tab:'gestao',sub:'mats'})">${ic('file')}<div class="grow">${mats} matrícula${mats>1?'s':''} aguardando aprovação<small>Toque para revisar</small></div><span class="cnt">${mats}</span></button>`:''}
  <div class="sec-t">Ações rápidas</div>
  <div class="grid2"><button class="tile" onclick="go({tab:'chamada'})">${ic('check')}<b>Fazer chamada</b><small>Treino de hoje</small></button><button class="tile" onclick="go({tab:'publicar'})">${ic('camera')}<b>Postar foto</b><small>Feed dos alunos</small></button>
  <button class="tile" onclick="go({tab:'publicar'})">${ic('bell')}<b>Novo aviso</b><small>Para todos</small></button><button class="tile" onclick="go({tab:'comps'})">${ic('medal')}<b>Competições</b><small>Lançar e confirmar</small></button></div>
  <div class="sec-t">Líderes de ${nomeMes(D.mi).toLowerCase()} <small class="mut">parcial</small></div>
  <div class="kings">${rc[0]?kingCard('Competição',rc[0].a.nome,`${rc[0].pts} pts • ${rc[0].ouros} ouro${rc[0].ouros!==1?'s':''}`):kingVazio('Competição')}${rf[0]?kingCard('Frequência',rf[0].a.nome,rf[0].freq+' treinos'):kingVazio('Frequência')}</div>
  <button class="btn ghost mt12" onclick="go({sub:'ranking'})">${ic('trophy')}Ver rankings completos</button>
  ${resp?notifCard():`<div class="info">${ic('shield')}<span>Acesso de auxiliar: chamada, fotos, avisos e competições. Graduação, matrículas e valores ficam com o professor responsável.</span></div>`}
  ${instalarCard()}`}
function pChamada(){const D=S.D;if(!S.chData)S.chData=hoje();const d=S.chData;
  const TD=turmasDia(d);let tsel=null;
  if(TD.length){if(!TD.some(t=>t.id===S.chTurma)){const n=new Date(),ag=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');S.chTurma=((d===hoje()&&TD.find(t=>hDia(t,dowDe(d)).f>=ag))||TD[0]).id;S.ch=null}tsel=TD.find(t=>t.id===S.chTurma)}
  const lista=tsel?ativos().filter(a=>{const ts=turmasDe(a);return !ts.length||ts.some(x=>x.id===tsel.id)}):ativos();S.chIds=new Set(lista.map(a=>a.id));
  const ckd=(D.ck||[]).filter(c=>c.data===d&&S.chIds.has(c.aluno_id)&&(!tsel||!c.turma_id||c.turma_id===tsel.id));const ckOf=id=>ckd.find(c=>c.aluno_id===id);const vai=ckd.filter(c=>c.vai).length,nao=ckd.filter(c=>!c.vai).length;
  const ordem=a=>{const c=ckOf(a.id);return c?(c.vai?0:2):1};const at=[...lista].sort((x,y)=>ordem(x)-ordem(y)||x.nome.localeCompare(y.nome));
  const presD=(D.pres||[]).filter(p=>p.data===d&&S.chIds.has(p.aluno_id));const salva=presD.length>0;
  if(!S.ch)S.ch=salva?new Set(presD.map(p=>p.aluno_id)):new Set(ckd.filter(c=>c.vai).map(c=>c.aluno_id));
  const nMes=id=>(D.pres||[]).filter(p=>p.aluno_id===id).length;
  const turmaUI=TD.length>1?`<label class="lbl">Turma</label><div class="seg">${TD.map(t=>`<button class="${t.id===S.chTurma?'on':''}" onclick="S.chTurma=${t.id};S.ch=null;render(true)">${esc(t.nome)} • ${hDia(t,dowDe(d)).i}</button>`).join('')}</div>`
    :tsel?`<p class="mut mt8" style="font-size:14px">Turma <b style="color:#fff">${esc(tsel.nome)}</b> • ${hDia(tsel,dowDe(d)).i} às ${hDia(tsel,dowDe(d)).f}</p>`
    :(D.turmas||[]).length?`<p class="mut tiny mt8">Nenhuma turma treina neste dia. Aparecem todos os alunos.</p>`:'';
  return `<div class="card"><div class="ch-head"><div><small class="mut">${dataExt(d)}</small><div class="h1" style="font-size:28px;margin-top:4px">Chamada</div></div><div style="text-align:right"><div class="ch-count" id="chc">${S.ch.size}</div><small class="mut">de ${at.length}</small></div></div>
  ${turmaUI}
  <label class="lbl">Data do treino</label><input class="in sm" type="date" value="${d}" min="${D.mi}" max="${hoje()}" onchange="S.chData=this.value;S.ch=null;render(true)">
  <div class="gap8 mt12"><button class="btn sm ghost" onclick="chTodos(true)">Marcar todos</button><button class="btn sm ghost" onclick="chTodos(false)">Limpar</button></div>
  <p class="mut tiny mt12">Check-in: <b style="color:var(--ok)">${vai} vão</b> • <b style="color:#ff7a7a">${nao} não vão</b> • ${at.length-vai-nao} sem resposta${!salva&&vai?'<br>Quem confirmou já vem marcado. Ajuste no fim da aula e salve.':''}</p></div>
  <div class="mt12 cols">${at.length?at.map(a=>`<button class="rowch ${S.ch.has(a.id)?'on':''}" id="ch-${a.id}" onclick="tg('${a.id}')"><div class="av">${initials(a.nome)}</div><div class="grow">${esc(a.nome)}<small>${bdot(S.mod,a.faixa)}${faixaNome(S.mod,a.faixa,a.grau)} • ${nMes(a.id)} no mês${tsel&&!turmasDe(a).length?' • <b style="color:var(--warn)">sem turma</b>':''}${ckOf(a.id)?(ckOf(a.id).vai?' • <b style="color:var(--ok)">confirmou</b>':' • <b style="color:#ff7a7a">não vai</b>'):''}${S.role==='resp'&&bloqueadoLocal(a.id)?' • <b style="color:#ff7a7a">bloqueado</b>':''}</small></div><div class="ck">${ic('check')}</div></button>`).join(''):'<div class="empty">Nenhum aluno nesta turma.</div>'}</div>
  ${at.length?`<div class="sticky"><button class="btn" onclick="salvarChamada()">${ic('check')}Salvar chamada</button></div>`:''}`}
function tg(id){S.ch.has(id)?S.ch.delete(id):S.ch.add(id);document.getElementById('ch-'+id).classList.toggle('on');$('#chc').textContent=S.ch.size}
function chTodos(v){S.ch=new Set(v?[...(S.chIds||new Set(ativos().map(a=>a.id)))]:[]);render(true)}
function salvarChamada(){const d=S.chData,D=S.D,vis=S.chIds||new Set(ativos().map(a=>a.id));const antes=new Set((D.pres||[]).filter(p=>p.data===d&&vis.has(p.aluno_id)).map(p=>p.aluno_id));
  const add=[...S.ch].filter(id=>!antes.has(id)),del=[...antes].filter(id=>!S.ch.has(id));
  act(async()=>{if(add.length)await q(sb.from('presencas').upsert(add.map(id=>({aluno_id:id,data:d,modalidade:S.mod})),{onConflict:'aluno_id,data',ignoreDuplicates:true}));
    if(del.length)await q(sb.from('presencas').delete().eq('data',d).in('aluno_id',del));
    const n=S.ch.size;S.ch=null;await loadData();render(true);toast(`Chamada salva: ${n} presente${n!==1?'s':''}`)})}
function pPublicar(){const D=S.D;const img=S.newImg;
  return `<div class="hello"><small>Feed dos alunos</small><h1 class="h1">Publicar</h1></div>
  <div class="sec-t" style="margin-top:6px">Foto do treino</div>
  ${img?`<div class="upl"><img src="${img}" alt="Prévia"></div>`:`<div style="opacity:.9">${feedCard(D.feed)}</div><p class="mut tiny mt8">Foto que os alunos estão vendo agora.</p>`}
  <label class="btn ghost mt12">${ic('camera')}${img?'Trocar foto':'Escolher foto'}<input type="file" accept="image/*" hidden onchange="lerFoto(this)"></label>
  <label class="lbl">Legenda</label><input class="in" id="leg" value="${esc(S.legDraft)}" placeholder="Ex.: Treino de quedas — ${dataExt(hoje()).split(',')[0].toLowerCase()}">
  <button class="btn mt12" onclick="publicarFoto()">Publicar no feed</button>
  <div class="info">${ic('info')}<span>A nova foto substitui a anterior, e a antiga é apagada automaticamente para não ocupar espaço. Só alunos e professores da modalidade conseguem ver e baixar.</span></div>
  <div class="sec-t">Avisos</div>
  <textarea class="in" id="avtxt" placeholder="Ex.: Não haverá treino no feriado."></textarea>
  <button class="btn mt8" onclick="publicarAviso()">${ic('bell')}Publicar aviso</button>
  <p class="mut tiny mt8">O aviso também chega no celular dos alunos que ativaram as notificações.</p>
  <div class="mt12">${D.avisos.map(v=>`<div class="aviso">${ic('bell')}<div><p>${esc(v.texto)}</p><small>${esc(v.autor_nome||'')} • ${quando(v.criado_em)}</small><button class="link" style="display:block;padding:4px 0 0;font-size:13px" onclick="lidosSheet(${v.id})">✓ Lido por ${lidosDe(v.id).length} de ${ativos().length}</button></div><button class="x" onclick="apagarAviso(${v.id})" aria-label="Apagar">${ic('x')}</button></div>`).join('')}</div>`}
// Duas versões: leve para o feed (todo mundo vê) e alta qualidade só para quem toca em "Baixar"
const FOTO_FEED={max:1080,q:.8},FOTO_HD={max:2048,q:.9};
function reduzir(im,cfg){return new Promise(res=>{const k=Math.min(1,cfg.max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(b=>res(b),'image/jpeg',cfg.q)})}
function lerFoto(inp){const f=inp.files&&inp.files[0];if(!f)return;S.legDraft=$('#leg').value;const r=new FileReader();
  r.onload=e=>{const im=new Image();im.onload=async()=>{const [b1,b2]=await Promise.all([reduzir(im,FOTO_FEED),reduzir(im,FOTO_HD)]);
    S.newBlob=b1;S.newHd=b2;S.newImg=URL.createObjectURL(b1);render(true)};im.onerror=()=>toast('Não consegui abrir essa imagem',true);im.src=e.target.result};r.readAsDataURL(f)}
function publicarFoto(){if(!S.newBlob){toast('Escolha uma foto primeiro',true);return}const leg=$('#leg').value.trim()||'Treino de hoje';
  act(async()=>{const path=`${S.mod}/${Date.now()}.jpg`;await q(sb.storage.from('feed').upload(path,S.newBlob,{contentType:'image/jpeg',upsert:false}));
    if(S.newHd){try{await q(sb.storage.from('feed').upload(hdPath(path),S.newHd,{contentType:'image/jpeg',upsert:false}))}catch(e){console.error('versão HD',e)}}
    await q(sb.from('feed').insert({modalidade:S.mod,foto_path:path,legenda:leg,autor_nome:autor()}));await apagarFotosAntigas(path);S.newImg=null;S.newBlob=null;S.newHd=null;S.legDraft='';await loadData();render(true);toast('Foto publicada no feed')})}
async function apagarFotosAntigas(manter){try{const r=await sb.from('feed').select('id,foto_path').eq('modalidade',S.mod).neq('foto_path',manter);const old=r.data||[];if(!old.length)return;
  await sb.storage.from('feed').remove(old.flatMap(o=>[o.foto_path,hdPath(o.foto_path)]));await sb.from('feed').delete().in('id',old.map(o=>o.id))}catch(e){console.error('limpeza de fotos',e)}}
function publicarAviso(){const t=$('#avtxt').value.trim();if(!t){toast('Escreva o aviso',true);return}act(async()=>{const r=await q(sb.from('avisos').insert({modalidade:S.mod,texto:t,autor_nome:autor()}).select('id').single());await loadData();render(true);toast('Aviso publicado. Enviando para o celular dos alunos…');
  if(r&&r.id)sb.functions.invoke('notificar',{body:{acao:'novo_aviso',aviso_id:r.id}}).then(({data})=>{if(data&&data.ok)toast(data.enviados?`Aviso enviado para ${data.enviados} celular${data.enviados>1?'es':''}`:'Aviso publicado. Nenhum aluno ativou as notificações ainda.')}).catch(()=>{})})}
const lidosDe=id=>{const at=new Set(ativos().map(a=>a.id));return (S.D.lidos||[]).filter(l=>l.aviso_id===id&&at.has(l.aluno_id))};
function lidosSheet(id){const v=(S.D.avisos||[]).find(x=>x.id===id);const l=lidosDe(id);const ja=new Set(l.map(x=>x.aluno_id));const falta=ativos().filter(a=>!ja.has(a.id));
  openSheet(`<h3>Leitura do aviso</h3><p class="mut" style="white-space:pre-wrap">${esc((v&&v.texto||'').slice(0,160))}${v&&v.texto.length>160?'…':''}</p>
  <div class="sec-t">Leram <span class="cnt">${l.length}</span></div>${l.length?l.sort((x,y)=>x.lido_em<y.lido_em?-1:1).map(x=>`<div class="li"><div class="grow">${esc(nomeAluno(x.aluno_id))}<small>${dataHora(x.lido_em)}</small></div><span style="color:var(--ok)">${ic('check')}</span></div>`).join(''):'<div class="empty">Ninguém confirmou ainda.</div>'}
  <div class="sec-t">Ainda não leram <span class="cnt">${falta.length}</span></div>${falta.map(a=>`<div class="li"><div class="grow">${esc(a.nome)}</div></div>`).join('')||'<div class="empty">Todos leram.</div>'}`)}
function apagarAviso(id){act(async()=>{await q(sb.from('avisos').delete().eq('id',id));await loadData();render(true);toast('Aviso removido')})}
function pComps(){const D=S.D;const pend=(D.comps||[]).filter(c=>c.status==='pendente'),ok=(D.comps||[]).filter(c=>c.status==='confirmado'&&c.data>=D.mi);
  return `<div class="hello"><small>Resultados</small><h1 class="h1">Competições</h1></div>
  <button class="btn" onclick="compSheet(true)">${ic('plus')}Lançar resultado</button>
  <div class="sec-t">Aguardando confirmação ${pend.length?`<span class="cnt">${pend.length}</span>`:''}</div>
  ${pend.length?pend.map(c=>{const [n,cls,t]=COL[c.colocacao];return `<div class="card" style="margin-bottom:8px"><div class="row"><div class="medal ${cls}">${t}</div><div style="flex:1"><b>${esc(nomeAluno(c.aluno_id))}</b><br><small class="mut">${esc(c.evento)}${c.categoria?' • '+esc(c.categoria):''} • ${brCurto(c.data)} • ${n}</small></div></div><p class="mut tiny mt8">Enviado pelo aluno</p><div class="gap8 mt8"><button class="btn sm ok" style="flex:1" onclick="confComp('${c.id}',true)">${ic('check')}Confirmar</button><button class="btn sm danger" style="flex:1" onclick="confComp('${c.id}',false)">Recusar</button></div></div>`}).join(''):'<div class="empty">Nada para confirmar.</div>'}
  <div class="sec-t">Resultados de ${nomeMes(D.mi).toLowerCase()}</div>${ok.map(c=>compRow(c,nomeAluno(c.aluno_id))).join('')||'<div class="empty">Nenhum resultado ainda.</div>'}`}
function confComp(id,v){act(async()=>{if(v)await q(sb.from('competicoes').update({status:'confirmado',confirmado_por:uid()}).eq('id',id));else await q(sb.from('competicoes').delete().eq('id',id));
  await loadData();render(true);toast(v?'Confirmado — já conta no ranking':'Resultado recusado')})}

/* ---------- GESTÃO (responsável) ---------- */
function pGestao(){if(S.role!=='resp')return '';if(!S.sub)S.finMes=null;if(S.sub)return backBar('Gestão')+({mats:gMats,alunos:gAlunos,fin:gFin,equipe:gEquipe,contratos:gContratos,turmas:gTurmas}[S.sub]||gMats)();
  const D=S.D;const at=ativos();const mens=D.mens||[];const rec=mens.filter(x=>x.status==='pago').reduce((t,x)=>t+Number(x.valor),0);const ab=mens.filter(x=>x.status!=='pago').reduce((t,x)=>t+Number(x.valor),0);const abAnt=(D.atr||[]).reduce((t,x)=>t+Number(x.valor),0);
  const ac=at.filter(a=>contratoOk(a,D.cfg)).length;const mats=(D.alunos||[]).filter(a=>a.status==='pendente').length;const aux=(D.equipe||[]).filter(x=>x.papel==='aux').length;
  return `<div class="hello"><small>Somente professor responsável</small><h1 class="h1">Gestão</h1></div>
  <div class="card"><small class="mut">${nomeMes(D.mi)}/${D.mi.slice(0,4)}</small><div class="row mt8" style="justify-content:space-between"><div><b style="font-size:22px;color:var(--ok)">${money(rec)}</b><br><small class="mut">recebido</small></div><div style="text-align:right"><b style="font-size:22px;color:var(--warn)">${money(ab)}</b><br><small class="mut">em aberto</small></div></div><div class="bar mt12"><i style="width:${Math.round(rec/((rec+ab)||1)*100)}%;background:linear-gradient(90deg,#1fa85a,#2ecc71)"></i></div>${abAnt?`<p class="mut tiny mt8">+ <b style="color:#ff7a7a">${money(abAnt)}</b> em atraso de meses anteriores</p>`:''}</div>
  <div class="grid2 mt12">
   <button class="tile" onclick="go({sub:'mats'})">${mats?`<span class="cnt">${mats}</span>`:''}${ic('file')}<b>Matrículas</b><small>${mats} aguardando</small></button>
   <button class="tile" onclick="go({sub:'alunos'})">${ic('users')}<b>Alunos</b><small>${at.length} ativos</small></button>
   <button class="tile" onclick="go({sub:'turmas'})">${ic('clock')}<b>Turmas</b><small>${(S.D.turmas||[]).filter(t=>t.ativa).length||'Cadastrar'} ${(S.D.turmas||[]).filter(t=>t.ativa).length===1?'turma ativa':(S.D.turmas||[]).filter(t=>t.ativa).length?'turmas ativas':'horários'}</small></button>
   <button class="tile" onclick="go({sub:'fin'})">${ic('money')}<b>Financeiro</b><small>Mensalidades</small></button>
   <button class="tile" onclick="go({sub:'contratos'})">${ic('shield')}<b>Contratos</b><small>${ac} de ${at.length} aceitos</small></button>
   <button class="tile" onclick="go({sub:'equipe'})">${ic('user')}<b>Equipe</b><small>${aux} auxiliar${aux!==1?'es':''}</small></button>
   <button class="tile" onclick="go({tab:'painel',sub:'ranking'})">${ic('trophy')}<b>Rankings</b><small>Rei do Tatame</small></button>
  </div>`}
function gMats(){const l=(S.D.alunos||[]).filter(a=>a.status==='pendente');return `<div class="h1 mt8">Matrículas</div>
  <button class="btn ghost mt12" onclick="novoAlunoSheet()">${ic('plus')}Cadastrar aluno direto</button>
  <div class="sec-t">Aguardando aprovação</div>
  ${l.length?l.map(m=>{const id=idade(m.nascimento);return `<div class="card" style="margin-bottom:8px"><div class="row"><div class="av">${initials(m.nome)}</div><div style="flex:1"><b>${esc(m.nome)}</b><br><small class="mut">${id!=null?id+' anos • ':''}enviada em ${br(m.criado_em.slice(0,10))}</small></div></div>
   ${m.resp_nome?`<p class="mt8" style="font-size:13px">Responsável: <b>${esc(m.resp_nome)}</b>${m.resp_parentesco?' ('+esc(m.resp_parentesco)+')':''}${m.resp_telefone?' • '+esc(m.resp_telefone):''}</p>`:''}
   <p class="mut tiny mt8">${m.telefone?esc(m.telefone)+' • ':''}${esc(m.email_acesso||'')}${m.contrato_aceito_em?' • contrato aceito em '+dataHora(m.contrato_aceito_em):''}</p>
   <div class="gap8 mt12"><button class="btn sm ok" style="flex:1" onclick="aprovar('${m.id}',true)">${ic('check')}Aprovar</button><button class="btn sm danger" style="flex:1" onclick="aprovar('${m.id}',false)">Recusar</button></div></div>`}).join(''):'<div class="empty">Nenhuma matrícula pendente.</div>'}`}
function aprovar(id,v){act(async()=>{await q(sb.from('alunos').update({status:v?'ativo':'recusado'}).eq('id',id));await loadData();render(true);toast(v?'Matrícula aprovada!':'Matrícula recusada')})}
function novoAlunoSheet(){openSheet(`<h3>Cadastrar aluno</h3><p class="mut">O aluno entra no app criando uma conta com o e-mail de acesso informado.</p>
  <label class="lbl">Nome completo</label><input class="in" id="n_nome"><label class="lbl">Data de nascimento</label><input class="in" id="n_nasc" type="date" max="${hoje()}">
  <label class="lbl">CPF</label><input class="in" id="n_cpf" inputmode="numeric" placeholder="000.000.000-00">
  <label class="lbl">WhatsApp</label><input class="in" id="n_tel" inputmode="tel" placeholder="(91) 90000-0000">
  <label class="lbl">Responsável (se menor de idade)</label><input class="in" id="n_resp">
  <label class="lbl">E-mail de quem vai usar o app (opcional)</label><input class="in" id="n_email" type="email" inputmode="email">
  <label class="lbl">Faixa</label><select class="in" id="n_faixa">${BELTS[S.mod].map((b,i)=>`<option value="${i}">${b[0]}</option>`).join('')}</select>
  <label class="lbl">Valor da mensalidade (opcional)</label><input class="in" id="n_val" type="number" step="0.01" min="0" inputmode="decimal" placeholder="${precoPadrao().toFixed(2).replace('.',',')} (padrão)">
  <button class="btn mt16" onclick="salvarNovo()">Cadastrar</button>`)}
function dadosSheet(id){const a=(S.D.alunos||[]).find(x=>x.id===id);openSheet(`<h3>Editar dados</h3><p class="mut">${esc(a.nome)}</p>${formDados(a,(S.D.priv||{})[id])}<button class="btn mt16" onclick="salvarDadosProf('${id}')">${ic('check')}Salvar</button>`)}
function salvarDadosProf(id){const d=lerDados(id);if(!d)return;act(async()=>{await q(sb.rpc('salvar_dados',d));await loadData();render(true);alunoSheet(id);toast('Dados salvos')})}
function salvarNovo(){const nome=$('#n_nome').value.trim(),nasc=$('#n_nasc').value;if(!nome||!nasc){toast('Preencha nome e nascimento',true);return}const menor=idade(nasc)<18;const resp=$('#n_resp').value.trim();
  if(menor&&!resp){toast('Informe o responsável',true);return}const cpf=soDig($('#n_cpf').value);if(cpf&&!cpfValido(cpf)){toast('CPF inválido. Confira os números.',true);return}
  const vt=$('#n_val').value.trim().replace(',','.');const v=vt===''?null:parseFloat(vt);if(vt!==''&&!(v>=0)){toast('Valor inválido',true);return}
  act(async()=>{const novo=await q(sb.from('alunos').insert({modalidade:S.mod,nome,nascimento:nasc,telefone:$('#n_tel').value.trim()||null,resp_nome:resp||null,acesso:menor?'responsavel':'aluno',email_acesso:$('#n_email').value.trim()||null,faixa:+$('#n_faixa').value,status:'ativo'}).select('id').single());
    if(cpf&&novo&&novo.id)await q(sb.rpc('salvar_dados',{p_aluno:novo.id,p_nome:nome,p_nascimento:nasc,p_telefone:$('#n_tel').value.trim()||null,p_cpf:cpf,p_resp_nome:resp||null,p_resp_telefone:null,p_resp_cpf:null}));
    if(v!==null&&novo&&novo.id)await q(sb.from('valores_alunos').upsert({aluno_id:novo.id,modalidade:S.mod,valor:v},{onConflict:'aluno_id'}));
    closeSheet();await loadData();render(true);toast('Aluno cadastrado')})}
function gAlunos(){const l=(S.D.alunos||[]).filter(a=>a.status==='ativo'||a.status==='inativo');const mrow=id=>(S.D.mens||[]).find(x=>x.aluno_id===id);
  return `<div class="h1 mt8">Alunos</div><div class="search mt12">${ic('search')}<input class="in" placeholder="Buscar aluno" oninput="filtra(this.value)"></div>
  <div class="mt12 cols">${l.length?l.map(a=>`<button class="li fa" style="${a.status==='inativo'?'opacity:.5':''}" data-n="${esc(a.nome.toLowerCase())}" onclick="alunoSheet('${a.id}')"><div class="av">${initials(a.nome)}</div><div class="grow">${esc(a.nome)}<small>${bdot(S.mod,a.faixa)}${faixaNome(S.mod,a.faixa,a.grau)}${(S.D.turmas||[]).length>1&&a.status==='ativo'?(turmasDe(a).length?' • '+turmasDe(a).map(t=>esc(t.nome)).join(' + '):' • <b style="color:var(--warn)">sem turma</b>'):''}${a.resp_nome?' • menor':''}${a.status==='inativo'?' • inativo':''}${!a.user_id?' • sem login':''}${valorDe(a.id)?' • '+money(valorDe(a.id).valor):''}</small></div>${a.status==='ativo'?payBadge(statusMens(mrow(a.id),S.D.cfg)):''}</button>`).join(''):'<div class="empty">Nenhum aluno ainda.</div>'}</div>`}
function gTurmas(){const T=S.D.turmas||[],al=ativos();const nAl=t=>al.filter(a=>turmasDe(a).some(x=>x.id===t.id)).length;const sem=T.filter(t=>t.ativa).length>1?al.filter(a=>!temTurmaPropria(a)).length:0;
  return `<div class="h1 mt8">Turmas e horários</div><p class="mut" style="margin:6px 0 14px">Cada aluno faz check-in no horário da turma dele, até 1 hora antes do treino.</p>
  ${sem?`<div class="warnbox" style="margin-bottom:12px">${ic('alert')}<span><b>${sem} aluno${sem>1?'s':''} sem turma.</b> Ele${sem>1?'s':''} escolhe${sem>1?'m':''} a turma no próximo acesso, ou você define na ficha (Gestão → Alunos).</span></div>`:''}
  <div class="cols">${T.map(t=>`<div class="card" style="margin-bottom:10px${t.ativa?'':';opacity:.75'}"><div class="row" style="justify-content:space-between"><b style="font-size:16px">${esc(t.nome)}</b><span class="tagt ${t.ativa?'':'off'}">${t.ativa?'Ativa':'Pausada'}</span></div>
    <div style="margin-top:8px;display:grid;gap:4px">${linhasTurma(t).map(l=>`<div class="row" style="justify-content:space-between;gap:10px"><span class="mut" style="font-size:14px">${eJunta(l.dias.map(x=>DSEML[x]))}</span><b style="font:800 18px Inter;white-space:nowrap">${l.i} – ${l.f}</b></div>`).join('')}</div>
    <small class="mut">${nAl(t)} aluno${nAl(t)!==1?'s':''} • check-in até 1 hora antes</small>
    <button class="btn sm ghost mt12" style="width:100%" onclick="turmaSheet(${t.id})">Editar</button></div>`).join('')}</div>
  ${T.length?'':`<div class="empty">Nenhuma turma cadastrada. Enquanto não houver turmas, o check-in fica aberto todos os dias.</div>`}
  <button class="btn mt12" onclick="turmaSheet(0)">${ic('plus')}Nova turma</button>
  <div class="info">${ic('info')}<span>Turma <b>pausada</b> não aparece para os alunos. Quando começar, é só ativar. Um aluno pode estar em mais de uma turma: marque na ficha dele.</span></div>`}
function diasRows(){return [1,2,3,4,5,6,0].map(d=>{const h=S.tH[d];return `<div class="drow ${h?'':'off'}"><button type="button" class="${h?'on':''}" onclick="tgDiaT(${d})">${DSEM[d]}</button>${h?`<input class="in sm" type="time" value="${h.i}" oninput="S.tH[${d}].i=this.value" onchange="S.tH[${d}].i=this.value"><span class="mut">até</span><input class="in sm" type="time" value="${h.f}" oninput="S.tH[${d}].f=this.value" onchange="S.tH[${d}].f=this.value">`:'<span class="mut" style="font-size:13px">sem treino</span>'}</div>`}).join('')}
function tgDiaT(d){if(S.tH[d])delete S.tH[d];else{const v=Object.values(S.tH);const u=v[v.length-1]||{i:'19:00',f:'20:00'};S.tH[d]={i:u.i,f:u.f}}$('#t_dias').innerHTML=diasRows()}
function turmaSheet(id){const t=id?(S.D.turmas||[]).find(x=>x.id===id):{nome:'',dias:[1,3,5],inicio:'19:00',fim:'20:00',ativa:true,horarios:{}};if(!t)return;
  S.tH={};for(const d of ordDias(t.dias))S.tH[d]=hDia(t,d);
  openSheet(`<h3>${id?'Editar turma':'Nova turma'}</h3>
  <label class="lbl">Nome da turma</label><input class="in sm" id="t_nome" maxlength="40" placeholder="Ex.: Adulto, Infantil, Kids" value="${esc(t.nome)}">
  <label class="lbl">Dias e horários</label><div id="t_dias">${diasRows()}</div>
  <small class="mut" style="display:block;margin-top:8px">Toque no dia para ligar ou desligar. Cada dia pode ter um horário diferente.</small>
  <label class="row mt16" style="justify-content:space-between;gap:12px;cursor:pointer"><span><b>Turma ativa</b><br><small class="mut">Aparece para os alunos fazerem check-in</small></span><input type="checkbox" class="swc" id="t_ativa" ${t.ativa?'checked':''}></label>
  <button class="btn mt16" onclick="salvarTurma(${id||0})">${ic('check')}Salvar turma</button>
  ${id?`<button class="btn ghost mt8" style="color:#ff7a7a;border-color:rgba(255,90,90,.45)" onclick="excluirTurma(${id},this)">${ic('x')}Excluir turma</button>`:''}
  <button class="btn ghost mt8" onclick="closeSheet()">Cancelar</button>`)}
function salvarTurma(id){const nome=($('#t_nome').value||'').trim(),dias=ordDias(Object.keys(S.tH));
  if(!nome)return toast('Coloque o nome da turma',true);if(!dias.length)return toast('Escolha pelo menos um dia',true);
  for(const d of dias){const h=S.tH[d];if(!h.i||!h.f)return toast(`Preencha o horário de ${DSEML[d].toLowerCase()}`,true);if(h.f<=h.i)return toast(`${DSEML[d]}: o fim precisa ser depois do começo`,true)}
  const p=S.tH[dias[0]],iguais=dias.every(d=>S.tH[d].i===p.i&&S.tH[d].f===p.f);
  const obj={nome,dias,inicio:p.i,fim:p.f,ativa:$('#t_ativa').checked,horarios:iguais?{}:Object.fromEntries(dias.map(d=>[d,{i:S.tH[d].i,f:S.tH[d].f}]))};
  act(async()=>{if(id)await q(sb.from('turmas').update(obj).eq('id',id));else await q(sb.from('turmas').insert({...obj,modalidade:S.mod}));
    closeSheet();await loadData();render(true);toast(id?'Turma atualizada':'Turma criada')})}
function tgTurmaAluno(aid,tid){const a=(S.D.alunos||[]).find(x=>x.id===aid);const cur=new Set(turmasDe(a).map(t=>t.id));cur.has(tid)?cur.delete(tid):cur.add(tid);
  act(async()=>{await q(sb.rpc('definir_turmas',{p_aluno:aid,p_turmas:[...cur]}));await loadData();alunoSheet(aid);render(true);toast('Turmas atualizadas')})}
function excluirTurma(id,btn){if(!btn.dataset.c){btn.dataset.c=1;btn.innerHTML=ic('alert')+'Toque de novo para excluir';setTimeout(()=>{if(btn.isConnected){delete btn.dataset.c;btn.innerHTML=ic('x')+'Excluir turma'}},4000);return}
  act(async()=>{await q(sb.from('turmas').delete().eq('id',id));closeSheet();await loadData();render(true);toast('Turma excluída')})}
function filtra(v){v=v.toLowerCase();document.querySelectorAll('.fa').forEach(e=>e.style.display=e.dataset.n.includes(v)?'':'none')}
function alunoSheet(id){const a=(S.D.alunos||[]).find(x=>x.id===id),jj=fam(S.mod)==='jj',D=S.D;const m=(D.mens||[]).find(x=>x.aluno_id===id);const st=statusMens(m,D.cfg);const nPres=(D.pres||[]).filter(p=>p.aluno_id===id).length;const id2=idade(a.nascimento);
  openSheet(`<div class="row"><div class="av" style="width:54px;height:54px;font-size:17px;border:2px solid var(--acc)">${initials(a.nome)}</div><div><h3>${esc(a.nome)}</h3><small class="mut">${id2!=null?id2+' anos':''}${a.resp_nome?' • responsável: '+esc(a.resp_nome):''}</small></div></div>
  ${bloqueadoLocal(a.id)?`<div class="warnbox mt8" style="border-color:rgba(255,90,90,.4);background:rgba(255,90,90,.07)">${ic('shield')}<span><b>App bloqueado por atraso.</b> Libera quando você confirmar o pagamento.</span></div>`:''}
  <hr class="sep"><div class="row" style="justify-content:space-between"><b>Dados pessoais</b><button class="link" onclick="dadosSheet('${a.id}')">Editar</button></div>
  ${(()=>{const p=(D.priv||{})[a.id]||{};const lin=(k,v)=>`<div class="row mt8" style="justify-content:space-between;font-size:14px"><span class="mut">${k}</span><span style="text-align:right">${v}</span></div>`;
    const wa=t=>t?`<a href="${waLink(t)}" target="_blank" rel="noopener" style="color:var(--ok)">${esc(t)}</a>`:'<span class="mut">—</span>';
    return lin('Nascimento',a.nascimento?br(a.nascimento):'—')+lin('CPF',p.cpf?fmtCpf(p.cpf):'<span style="color:var(--warn)">não informado</span>')+lin('WhatsApp',wa(a.telefone))
     +(a.resp_nome?lin('Responsável',esc(a.resp_nome)+(a.resp_parentesco?' ('+esc(a.resp_parentesco)+')':''))+lin('CPF do responsável',p.resp_cpf?fmtCpf(p.resp_cpf):'<span style="color:var(--warn)">não informado</span>')+lin('WhatsApp do responsável',wa(a.resp_telefone)):'')
     +lin('E-mail de acesso',esc(a.email_acesso||'—'))})()}
  ${(D.turmas||[]).length?`<hr class="sep"><div class="row" style="justify-content:space-between"><b>Turmas</b><small class="mut">toque para marcar uma ou mais</small></div><div class="radio mt8" style="flex-wrap:wrap">${D.turmas.map(t=>`<button class="${turmasDe(a).some(x=>x.id===t.id)?'on':''}" onclick="tgTurmaAluno('${a.id}',${t.id})">${esc(t.nome)}<br><small>${horarioTxt(t)}${t.ativa?'':' • pausada'}</small></button>`).join('')}</div>${turmasDe(a).length?'':'<small style="color:var(--warn)">Sem turma: marque pelo menos uma para o aluno fazer check-in.</small>'}`:''}
  <hr class="sep"><b>Graduação</b>${belt(S.mod,a.faixa,a.grau,240)}
  <div class="gap8"><div style="flex:2"><label class="lbl">Faixa</label><select class="in" id="g_f">${BELTS[S.mod].map((b,i)=>`<option value="${i}" ${i===a.faixa?'selected':''}>${b[0]}</option>`).join('')}</select></div>
  ${jj?`<div style="flex:1"><label class="lbl">Grau</label><select class="in" id="g_g">${[0,1,2,3,4].map(g=>`<option ${g===a.grau?'selected':''}>${g}</option>`).join('')}</select></div>`:''}</div>
  <button class="btn sm mt8" style="width:100%" onclick="salvarGrad('${a.id}')">Salvar graduação</button>
  <hr class="sep"><b>Acesso ao app</b>
  ${a.resp_nome?`<div class="radio"><button class="${a.acesso==='responsavel'?'on':''}" onclick="setCampo('${a.id}',{acesso:'responsavel'})">Responsável<br><small>${esc(first(a.resp_nome))}</small></button><button class="${a.acesso==='aluno'?'on':''}" onclick="setCampo('${a.id}',{acesso:'aluno'})">Próprio aluno<br><small>${esc(first(a.nome))}</small></button></div>`:''}
  <label class="lbl">E-mail de quem usa o app ${a.user_id?'<span class="badge b-ok">conta ligada</span>':'<span class="badge b-mut">sem conta</span>'}</label>
  <div class="gap8"><input class="in sm" id="g_em" type="email" value="${esc(a.email_acesso||'')}"><button class="btn sm" onclick="setCampo('${a.id}',{email_acesso:$('#g_em').value.trim()||null})">Salvar</button></div>
  ${a.user_id?`<button class="btn sm ghost mt8" style="width:100%" onclick="gerarSenha('${a.id}',this)">${ic('shield')}Gerar nova senha</button><p class="mut tiny mt8">Use quando o aluno esquecer a senha. Você recebe uma senha temporária para enviar pelo WhatsApp.</p>`:''}
  <hr class="sep"><b>Valor da mensalidade</b>
  <div class="gap8 mt8"><div class="search" style="flex:1"><span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--mut);font-weight:700">R$</span><input class="in sm" id="v_val" style="padding-left:38px" type="number" step="0.01" min="0" inputmode="decimal" placeholder="${precoPadrao().toFixed(2).replace('.',',')} (padrão)" value="${valorDe(a.id)?Number(valorDe(a.id).valor):''}"></div><button class="btn sm" onclick="salvarValor('${a.id}')">Salvar</button></div>
  <input class="in sm mt8" id="v_obs" placeholder="Motivo do desconto (opcional)" value="${esc((valorDe(a.id)||{}).obs||'')}">
  <p class="mut tiny mt8">Deixe vazio para usar o valor padrão (${money(precoPadrao())}). Só você e o próprio aluno veem esse valor.</p>
  ${a.status==='ativo'?`<hr class="sep"><div class="row" style="justify-content:space-between"><b>Mensalidade de ${nomeMes(D.mi).toLowerCase()}</b>${payBadge(st)}</div>
  <p class="mut mt8" style="font-size:13px">${money(m?m.valor:(valorDe(a.id)?valorDe(a.id).valor:precoPadrao()))}${m&&m.status==='pago'?' • pago'+(m.metodo?' via '+m.metodo:''):''}</p>
  ${m&&m.status!=='pago'?`<button class="btn sm ok mt8" style="width:100%" onclick="pagSheet(${m.id})">${ic('money')}Registrar pagamento</button>`:''}`:''}
  ${(()=>{const at=(D.atr||[]).filter(x=>x.aluno_id===id);return at.length?`<div class="warnbox mt8" style="border-color:rgba(255,90,90,.35);background:rgba(255,90,90,.07)">${ic('alert')}<span><b>${at.length} mensalidade${at.length>1?'s':''} atrasada${at.length>1?'s':''}</b> de meses anteriores: ${at.map(x=>abrev(x.competencia)).join(', ')} (${money(at.reduce((t,x)=>t+Number(x.valor),0))})</span></div>`:''})()}
  <button class="btn sm ghost mt8" style="width:100%" onclick="histSheet('${a.id}')">${ic('money')}Ver todos os meses</button>
  <hr class="sep"><div class="row" style="justify-content:space-between"><b>Frequência</b><span>${nPres} treino${nPres!==1?'s':''} em ${nomeMes(D.mi).toLowerCase()}</span></div>
  <div class="row mt12" style="justify-content:space-between"><b>Contrato</b>${contratoOk(a,D.cfg)?'<span class="badge b-ok">Aceito</span>':'<span class="badge b-warn">Pendente</span>'}</div>
  ${a.status==='ativo'?`<button class="btn danger mt16" onclick="setCampo('${a.id}',{status:'inativo'},true)">Inativar aluno</button>`:`<button class="btn ok mt16" onclick="setCampo('${a.id}',{status:'ativo'},true)">Reativar aluno</button>`}
  ${S.role==='resp'?`<button class="btn ghost mt8" style="color:#ff7a7a;border-color:rgba(255,90,90,.45)" onclick="excluirSheet('${a.id}')">${ic('x')}Excluir aluno</button>`:''}`)}
function excluirSheet(id){const a=(S.D.alunos||[]).find(x=>x.id===id);if(!a)return;const D=S.D;
  const ab=[...(D.mens||[]).filter(x=>x.aluno_id===id&&x.status!=='pago'),...(D.atr||[]).filter(x=>x.aluno_id===id)];const tot=ab.reduce((t,x)=>t+Number(x.valor),0);
  openSheet(`<h3>Excluir ${esc(first(a.nome))}?</h3>
  <p class="mut">Isso apaga <b style="color:#fff">tudo</b> de ${esc(a.nome)} no app: dados pessoais e CPF, mensalidades, presenças, graduações, competições e o acesso ao app. <b style="color:#ff7a7a">Não dá para desfazer.</b></p>
  ${ab.length?`<div class="warnbox mt12" style="border-color:rgba(255,90,90,.35);background:rgba(255,90,90,.07)">${ic('alert')}<span><b>${ab.length} mensalidade${ab.length>1?'s':''} em aberto</b> (${money(tot)}): ${ab.map(x=>abrev(x.competencia)).join(', ')}. Esse registro também será apagado.</span></div>`:''}
  <div class="info">${ic('info')}<span>Se ${esc(first(a.nome))} voltar, é só fazer a matrícula de novo. Para guardar o histórico, use <b>Inativar</b> em vez de excluir.</span></div>
  <button class="btn danger mt12" onclick="excluirAluno('${id}',this)">${ic('x')}Excluir de vez</button>
  <button class="btn ghost mt8" onclick="alunoSheet('${id}')">Cancelar</button>`)}
function excluirAluno(id,btn){if(!btn.dataset.c){btn.dataset.c=1;btn.innerHTML=ic('alert')+'Toque de novo para confirmar';setTimeout(()=>{if(btn.isConnected){delete btn.dataset.c;btn.innerHTML=ic('x')+'Excluir de vez'}},4000);return}
  const a=(S.D.alunos||[]).find(x=>x.id===id);
  act(async()=>{await q(sb.rpc('excluir_aluno',{p_aluno:id}));closeSheet();await loadData();render(true);toast('Cadastro de '+(a?first(a.nome):'aluno')+' excluído do app')})}
function gerarSenha(id,btn){if(!btn.dataset.c){btn.dataset.c=1;btn.innerHTML=ic('alert')+'Toque de novo para confirmar';setTimeout(()=>{if(btn.isConnected){delete btn.dataset.c;btn.innerHTML=ic('shield')+'Gerar nova senha'}},4000);return}
  const a=(S.D.alunos||[]).find(x=>x.id===id);
  act(async()=>{const r=await sb.functions.invoke('senha',{body:{aluno_id:id}});
    if(r.error){let msg=r.error.message;try{const b=await r.error.context.json();msg=b.erro||msg}catch(e){}throw new Error(msg)}
    const d=r.data||{};if(!d.senha)throw new Error(d.erro||'Não foi possível gerar a senha.');
    const quem=a.acesso==='responsavel'&&a.resp_nome?a.resp_nome:a.nome;
    const msg=`Olá, ${first(quem)}! Sua senha temporária do app da academia é: ${d.senha}\nEntre com o e-mail ${d.email} e o app vai pedir para você criar uma senha nova.\n${location.origin+location.pathname}`;
    const tel=String((a.acesso==='responsavel'&&a.resp_telefone)||a.telefone||a.resp_telefone||'').replace(/\D/g,'');const fone=tel.length===10||tel.length===11?'55'+tel:tel;
    S.msgSenha=msg;
    openSheet(`<h3>Senha temporária</h3><p class="mut">${esc(a.nome)} • ${esc(d.email||'')}</p>
      <div class="card mt12" style="text-align:center"><small class="mut">Nova senha</small><div style="font:700 34px ui-monospace,Menlo,Consolas,monospace;letter-spacing:4px;margin-top:6px">${esc(d.senha)}</div><small class="mut">tudo em letras minúsculas</small></div>
      <p class="mut tiny mt8">No primeiro acesso com essa senha, o app pede para o aluno criar uma senha nova.</p>
      <a class="btn ok mt12" style="text-decoration:none" href="https://wa.me/${fone}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ic('chat')}Enviar pelo WhatsApp</a>
      <button class="btn ghost mt8" onclick="copiarMsgSenha()">${ic('file')}Copiar mensagem</button>`)})}
function copiarMsgSenha(){try{navigator.clipboard.writeText(S.msgSenha||'').then(()=>toast('Mensagem copiada'),()=>toast('Não deu para copiar aqui',true))}catch(e){toast('Não deu para copiar aqui',true)}}
function salvarValor(id){const t=$('#v_val').value.trim().replace(',','.');const obs=$('#v_obs').value.trim()||null;const v=t===''?null:parseFloat(t);
  if(t!==''&&!(v>=0)){toast('Valor inválido',true);return}
  act(async()=>{if(v===null)await q(sb.from('valores_alunos').delete().eq('aluno_id',id));
    else await q(sb.from('valores_alunos').upsert({aluno_id:id,modalidade:S.mod,valor:v,obs,atualizado_em:new Date().toISOString()},{onConflict:'aluno_id'}));
    await q(sb.from('mensalidades').update({valor:v===null?precoPadrao():v}).eq('aluno_id',id).eq('competencia',S.D.mi).eq('status','pendente'));
    await loadData();alunoSheet(id);render(true);toast(v===null?'Voltou ao valor padrão':'Valor salvo: '+money(v))})}
function salvarGrad(id){const a=S.D.alunos.find(x=>x.id===id);const f=+$('#g_f').value,g=$('#g_g')?+$('#g_g').value:0;if(f===a.faixa&&g===a.grau){toast('Nenhuma alteração',true);return}
  act(async()=>{await q(sb.from('alunos').update({faixa:f,grau:g}).eq('id',id));await loadData();alunoSheet(id);render(true);toast('Graduação atualizada: '+faixaNome(S.mod,f,g))})}
function setCampo(id,obj,fechar){act(async()=>{await q(sb.from('alunos').update(obj).eq('id',id));await loadData();if(fechar)closeSheet();else alunoSheet(id);render(true);toast('Salvo')})}
const todasMens=()=>{const D=S.D;return [...(D.mens||[]),...(D.atr||[]),...(D.finRows||[]),...(S.histRows||[])]};
const achaMens=id=>todasMens().find(x=>x.id===id);
const mesAno=c=>`${nomeMes(c)}/${c.slice(0,4)}`;
const abrev=c=>`${nomeMes(c).slice(0,3)}/${c.slice(2,4)}`;
function pagSheet(mid){const m=achaMens(mid);openSheet(`<h3>Registrar pagamento</h3><p class="mut">${esc(nomeAluno(m.aluno_id))} • ${mesAno(m.competencia)} • ${money(m.valor)}</p>
  <label class="lbl">Forma de pagamento</label><div class="radio" id="pg_m">${['Espécie','Pix','Cartão'].map((x,i)=>`<button class="${i===0?'on':''}" onclick="document.querySelectorAll('#pg_m button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${x}</button>`).join('')}</div>
  <button class="btn ok mt16" onclick="registrarPag(${mid})">${ic('check')}Confirmar pagamento</button>`)}
function registrarPag(mid){const met=$('#pg_m .on').textContent;const m=achaMens(mid);act(async()=>{await q(sb.from('mensalidades').update({status:'pago',metodo:met,pago_em:new Date().toISOString(),registrado_por:uid()}).eq('id',mid));closeSheet();await loadData();render(true);toast('Pagamento registrado ('+met+')');if(S.histAluno&&m&&m.aluno_id===S.histAluno)histSheet(S.histAluno)})}
function desfazerPag(mid){const m=achaMens(mid);act(async()=>{await q(sb.from('mensalidades').update({status:'pendente',metodo:null,pago_em:null}).eq('id',mid));await loadData();render(true);toast('Pagamento desfeito');if(S.histAluno&&m&&m.aluno_id===S.histAluno)histSheet(S.histAluno)})}
// todos os meses de um aluno (ficha do aluno)
async function histSheet(id){S.histAluno=id;const a=(S.D.alunos||[]).find(x=>x.id===id),cfg=S.D.cfg;
  try{S.histRows=await q(sb.from('mensalidades').select('*').eq('aluno_id',id).order('competencia',{ascending:false}).limit(240))||[]}catch(e){toast(e.message,true);return}
  const l=S.histRows,dev=l.filter(x=>x.status!=='pago'),tot=dev.reduce((t,x)=>t+Number(x.valor),0);
  openSheet(`<h3>${esc(a?a.nome:'Aluno')}</h3><p class="mut">Todas as mensalidades${dev.length?` • <b style="color:#ff7a7a">${dev.length} em aberto (${money(tot)})</b>`:' • tudo em dia'}</p>
  <div class="mt12">${l.length?l.map(m=>{const st=statusMens(m,cfg);return `<div class="li"><div class="grow">${mesAno(m.competencia)}<small>${money(m.valor)}${m.status==='pago'?' • pago'+(m.metodo?' via '+m.metodo:'')+(m.pago_em?' em '+brCurto(m.pago_em.slice(0,10)):''):m.informado_em?' • aluno informou que pagou':''}</small></div>${m.status==='pago'?`<button class="badge b-ok" style="border:0" onclick="if(confirmar(this))desfazerPag(${m.id})">Pago</button>`:`${payBadge(st)}<button class="btn sm ok" style="margin-left:6px" onclick="pagSheet(${m.id})">Registrar</button>`}</div>`}).join(''):'<div class="empty">Nenhuma mensalidade ainda.</div>'}</div>`)}
function finMes(n){const D=S.D;const alvo=addMes(S.finMes||D.mi,n);if(alvo>D.mi||alvo<(D.mes0||D.mi))return;S.finMes=alvo===D.mi?null:alvo;act(async()=>{await loadData();render(true)})}
function atrasoBloco(){const D=S.D,l=D.atr||[];if(!l.length)return '';const tot=l.reduce((t,x)=>t+Number(x.valor),0);
  const por={};l.forEach(m=>(por[m.aluno_id]=por[m.aluno_id]||[]).push(m));
  const al=Object.keys(por).sort((x,y)=>por[y].length-por[x].length||nomeAluno(x).localeCompare(nomeAluno(y)));
  return `<div class="sec-t">Atrasadas de meses anteriores <span class="cnt">${l.length}</span></div>
  <div class="card" style="border-color:rgba(255,90,90,.35);margin-bottom:8px"><div class="row" style="justify-content:space-between"><span class="mut">Total em atraso</span><b style="font-size:20px;color:#ff7a7a">${money(tot)}</b></div><p class="mut tiny mt8">${al.length} aluno${al.length>1?'s':''} com mensalidade atrasada. Toque no mês para registrar o pagamento.</p></div>
  ${al.map(id=>{const ms=por[id];return `<div class="card" style="margin-bottom:8px"><div class="row" style="justify-content:space-between"><b>${esc(nomeAluno(id))}</b><small style="color:#ff7a7a;font-weight:700">${money(ms.reduce((t,x)=>t+Number(x.valor),0))}</small></div>
    <div class="gap8 mt8" style="flex-wrap:wrap">${ms.map(m=>`<button class="btn sm ${m.informado_em?'':'danger'}" style="flex:0 0 auto" onclick="pagSheet(${m.id})">${abrev(m.competencia)} • ${money(m.valor)}${m.informado_em?' • informou':''}</button>`).join('')}</div>
    <button class="link mt8" onclick="histSheet('${id}')">Ver todos os meses</button></div>`}).join('')}`}
function gFin(){const D=S.D,cfg=D.cfg||{preco:0,dia_vencimento:10};const M=S.finMes||D.mi,atual=M===D.mi;const mens=atual?(D.mens||[]):(D.finRows||[]);const g=k=>mens.filter(x=>statusMens(x,cfg)===k);const ord={atrasado:0,pendente:1,pago:2};const met=k=>mens.filter(x=>x.status==='pago'&&x.metodo===k).length;
  const recM=mens.filter(x=>x.status==='pago').reduce((t,x)=>t+Number(x.valor),0),abM=mens.filter(x=>x.status!=='pago').reduce((t,x)=>t+Number(x.valor),0);
  return `<div class="h1 mt8">Financeiro</div>
  <div class="card mt12" style="padding:10px 12px"><div class="row" style="justify-content:space-between"><button class="btn sm ghost" style="flex:0 0 44px" ${M<=(D.mes0||D.mi)?'disabled':''} onclick="finMes(-1)" aria-label="Mês anterior">‹</button><div style="text-align:center"><b style="font-size:17px">${mesAno(M)}</b><br><small class="mut">${atual?'mês atual':'toque › para voltar'}</small></div><button class="btn sm ghost" style="flex:0 0 44px" ${atual?'disabled':''} onclick="finMes(1)" aria-label="Próximo mês">›</button></div>
  <div class="row mt8" style="justify-content:space-between;font-size:13px"><span class="mut">Recebido <b style="color:var(--ok)">${money(recM)}</b></span><span class="mut">Em aberto <b style="color:var(--warn)">${money(abM)}</b></span></div></div>
  <div class="sum3 mt12"><div class="stat"><b style="color:var(--ok)">${g('pago').length}</b><small>Em dia</small></div><div class="stat"><b style="color:var(--warn)">${g('pendente').length}</b><small>Pendentes</small></div><div class="stat"><b style="color:var(--bad)">${g('atrasado').length}</b><small>Atrasados</small></div></div>
  <div class="card mt12"><small class="mut">Recebido por forma de pagamento</small><div class="sum3 mt8"><div><b>${met('Cartão')}</b> <small class="mut">Cartão</small></div><div><b>${met('Pix')}</b> <small class="mut">Pix</small></div><div><b>${met('Espécie')}</b> <small class="mut">Espécie</small></div></div></div>
  ${atual?pedidosBloco()+atrasoBloco():''}
  <div class="sec-t">${atual?'Alunos — mês atual':'Alunos — '+mesAno(M).toLowerCase()}</div>
  <div class="cols">${mens.length?[...mens].sort((x,y)=>ord[statusMens(x,cfg)]-ord[statusMens(y,cfg)]||nomeAluno(x.aluno_id).localeCompare(nomeAluno(y.aluno_id))).map(m=>{const s=statusMens(m,cfg);return `<div class="li"><div class="av" style="width:34px;height:34px;font-size:11px">${initials(nomeAluno(m.aluno_id))}</div><div class="grow" onclick="histSheet('${m.aluno_id}')" style="cursor:pointer">${esc(nomeAluno(m.aluno_id))}<small>${m.status==='pago'?'Pago via '+(m.metodo||'—')+(m.pago_em?' em '+brCurto(m.pago_em.slice(0,10)):''):money(m.valor)+(valorDe(m.aluno_id)?' (valor próprio)':'')+' • vence '+pad(cfg.dia_vencimento)+'/'+M.slice(5,7)}</small></div>${m.status==='pago'?`<button class="badge b-ok" style="border:0" onclick="if(confirmar(this))desfazerPag(${m.id})">Pago</button>`:`<button class="btn sm ok" onclick="pagSheet(${m.id})">Registrar</button>`}</div>`}).join(''):'<div class="empty">Nenhuma mensalidade neste mês.</div>'}
  </div><div class="sec-t">Configuração</div>
  <div class="card"><div class="gap8"><div style="flex:1"><label class="lbl" style="margin-top:0">Valor padrão (R$)</label><input class="in sm" id="cf_p" type="number" step="0.01" inputmode="decimal" value="${cfg.preco}"></div><div style="flex:1"><label class="lbl" style="margin-top:0">Vencimento (dia)</label><input class="in sm" id="cf_d" type="number" min="1" max="28" value="${cfg.dia_vencimento}"></div></div>
  <label class="lbl">Chave Pix (aparece para os alunos)</label><input class="in sm" id="cf_pix" autocapitalize="none" placeholder="CPF, celular, e-mail ou chave aleatória" value="${esc(cfg.pix_chave?fmtChave(cfg.pix_chave):'')}">
  <div class="gap8"><div style="flex:2"><label class="lbl">Nome do favorecido</label><input class="in sm" id="cf_pixn" value="${esc(cfg.pix_nome||'')}"></div><div style="flex:1"><label class="lbl">Cidade</label><input class="in sm" id="cf_pixc" value="${esc(cfg.pix_cidade||'Belém')}"></div></div>
  <label class="chk"><input type="checkbox" id="cf_blq" ${cfg.bloqueio_atraso?'checked':''}><span><b>Bloquear o app de quem atrasar</b><br><small class="mut">No dia seguinte ao vencimento, o aluno só consegue abrir a Mensalidade. Libera quando você confirmar o pagamento.</small></span></label>
  <label class="lbl">InfiniteTag da InfinitePay (pagamento pelo app)</label><input class="in sm" id="cf_tag" autocapitalize="none" autocorrect="off" placeholder="Ex.: $suatag — deixe vazio para não usar" value="${esc(cfg.infinitepay_handle?'$'+cfg.infinitepay_handle:'')}">
  <p class="mut tiny mt8">${cfg.infinitepay_handle?'<b style="color:var(--ok)">Pagamento pelo app ativo.</b> O aluno paga com Pix ou cartão e a mensalidade é confirmada sozinha.':'Com a InfiniteTag, o aluno paga pelo app (Pix sem taxa ou cartão) e a mensalidade é confirmada sozinha. No app da InfinitePay, ative o <b>Checkout integrado</b>.'}</p>
  <button class="btn sm mt12" style="width:100%" onclick="salvarCfg()">Salvar</button><p class="mut tiny mt8">O valor padrão vale para quem não tem valor próprio, a partir das próximas mensalidades. Valores com desconto se definem na ficha de cada aluno (Gestão → Alunos).</p></div>`}
// chave Pix: CPF/CNPJ só números; celular no formato +55...; e-mail e chave aleatória como estão
function normChave(v){v=String(v||'').trim();if(!v)return '';if(/@/.test(v))return v.toLowerCase();const dg=v.replace(/\D/g,'');
  if(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v))return v.toLowerCase();
  if(/^\+/.test(v))return '+'+dg;if(dg.length===11&&/[.\-]/.test(v))return dg;if(dg.length===14)return dg;if(dg.length===11&&dg[2]==='9'&&!/[.\-]/.test(v)&&!/^\d{3}\.?\d{3}/.test(v))return '+55'+dg;return dg.length>=11?dg:v}
function pedidosBloco(){const D=S.D;const l=[...(D.atr||[]),...(D.mens||[])].filter(x=>x.status!=='pago'&&(x.informado_em||(x.link_solicitado_em&&!x.link_pagamento)));if(!l.length)return '';
  return `<div class="sec-t">Pedidos <span class="cnt">${l.length}</span></div>${l.map(m=>m.informado_em
   ?`<div class="card" style="margin-bottom:8px;border-color:rgba(245,180,0,.4)"><b>${esc(nomeAluno(m.aluno_id))}</b> informou que pagou ${mesAno(m.competencia).toLowerCase()} via <b>${esc(m.informado_metodo||'')}</b><br><small class="mut">${dataHora(m.informado_em)} • ${money(m.valor)}</small>
     <div class="gap8 mt12"><button class="btn sm ok" style="flex:1" onclick="confirmarInformado(${m.id})">${ic('check')}Recebi</button><button class="btn sm danger" style="flex:1" onclick="recusarInformado(${m.id})">Não recebi</button></div></div>`
   :`<div class="card" style="margin-bottom:8px"><b>${esc(nomeAluno(m.aluno_id))}</b> pediu o link do cartão (${mesAno(m.competencia).toLowerCase()})<br><small class="mut">${dataHora(m.link_solicitado_em)} • ${money(m.valor)}</small>
     <input class="in sm mt12" id="lk_${m.id}" inputmode="url" autocapitalize="none" placeholder="Cole aqui o link de pagamento"><button class="btn sm mt8" style="width:100%" onclick="enviarLink(${m.id})">${ic('link')}Enviar link para o aluno</button></div>`).join('')}`}
function enviarLink(mid){const u=($('#lk_'+mid).value||'').trim();if(!/^https?:\/\/\S+\.\S+/.test(u)){toast('Cole um link válido (começa com https://)',true);return}
  act(async()=>{await q(sb.from('mensalidades').update({link_pagamento:u}).eq('id',mid));avisar('link_enviado',mid);await loadData();render(true);toast('Link enviado! O aluno já vê no app.')})}
function confirmarInformado(mid){const m=achaMens(mid);act(async()=>{await q(sb.from('mensalidades').update({status:'pago',metodo:m.informado_metodo||'Pix',pago_em:new Date().toISOString(),registrado_por:uid()}).eq('id',mid));avisar('pago_confirmado',mid);await loadData();render(true);toast('Pagamento confirmado')})}
function recusarInformado(mid){act(async()=>{await q(sb.from('mensalidades').update({informado_em:null,informado_metodo:null}).eq('id',mid));avisar('pago_recusado',mid);await loadData();render(true);toast('Aviso removido. O aluno verá a mensalidade em aberto.')})}
function confirmar(b){if(b.dataset.c){return true}b.dataset.c=1;b.textContent='Desfazer?';b.className='badge b-warn';setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.textContent='Pago';b.className='badge b-ok'}},3000);return false}
function salvarCfg(){const p=parseFloat($('#cf_p').value),d=parseInt($('#cf_d').value);if(!(p>=0)||!(d>=1&&d<=28)){toast('Confira valor e dia (1 a 28)',true);return}
  const tg=$('#cf_tag'),tag=String(tg?tg.value:((S.D.cfg||{}).infinitepay_handle||'')).trim().replace(/^[$@]/,'').toLowerCase();if(tag&&!/^[a-z0-9_.-]{2,40}$/.test(tag)){toast('InfiniteTag inválida. Use só letras, números, _ ou .',true);return}
  const px=normChave(($('#cf_pix')||{}).value||''),pxn=(($('#cf_pixn')||{}).value||'').trim(),pxc=(($('#cf_pixc')||{}).value||'').trim();
  if(px&&!pxn){toast('Informe o nome do favorecido do Pix',true);return}
  act(async()=>{await q(sb.from('config').update({preco:p,dia_vencimento:d,infinitepay_handle:tag||null,pix_chave:px||null,pix_nome:pxn||null,pix_cidade:pxc||null,bloqueio_atraso:!!($('#cf_blq')||{}).checked}).eq('modalidade',S.mod));await loadData();render(true);toast('Configuração salva')})}
function gEquipe(){const D=S.D;const eq=D.equipe||[];const aux=eq.filter(e=>e.papel==='aux');const conv=(D.convites||[]).filter(c=>c.papel==='aux');
  return `<div class="h1 mt8">Equipe</div>
  ${eq.filter(e=>e.papel==='resp').map(e=>`<div class="li mt12"><div class="av" style="border:2px solid var(--acc)">${initials(e.nome)}</div><div class="grow">Prof. ${esc(e.nome||'')}<small>Responsável • acesso completo</small></div></div>`).join('')}
  <div class="sec-t">Auxiliares</div>
  ${aux.map(x=>`<div class="li"><div class="av">${initials(x.nome)}</div><div class="grow">${esc(x.nome||'Auxiliar')}<small>Com acesso ao app</small></div><button class="btn sm danger" onclick="remAux('${x.user_id}')">Remover</button></div>`).join('')}
  ${conv.map(c=>`<div class="li"><div class="av">${initials(c.nome||c.email)}</div><div class="grow">${esc(c.nome||c.email)}<small>${esc(c.email)} • aguardando criar a conta</small></div><button class="btn sm danger" onclick="remConvite('${esc(c.email)}')">Remover</button></div>`).join('')}
  ${!aux.length&&!conv.length?'<div class="empty">Nenhum auxiliar ainda.</div>':''}
  <div class="card mt12"><b>Adicionar auxiliar</b><label class="lbl">Nome</label><input class="in sm" id="aux_n"><label class="lbl">E-mail (o mesmo que ele vai usar para criar a conta)</label><input class="in sm" id="aux_e" type="email" inputmode="email">
  <button class="btn sm mt12" style="width:100%" onclick="addAux()">${ic('plus')}Adicionar</button></div>
  <div class="card mt12"><b>O que o auxiliar pode fazer</b><div class="mt8" style="font-size:13.5px;line-height:1.7">${ic('check')} Marcar frequência<br>${ic('check')} Postar fotos e avisos<br>${ic('check')} Lançar e confirmar competições<br><span class="mut">${ic('x')} Graduação, matrículas, contratos e valores</span></div></div>`}
function addAux(){const n=$('#aux_n').value.trim(),e=$('#aux_e').value.trim().toLowerCase();if(!n||!e){toast('Preencha nome e e-mail',true);return}
  act(async()=>{await q(sb.from('convites_staff').insert({email:e,modalidade:S.mod,papel:'aux',nome:n}));await loadData();render(true);toast(first(n)+' adicionado à equipe')})}
function remAux(userId){act(async()=>{await q(sb.from('papeis').delete().eq('user_id',userId).eq('modalidade',S.mod).eq('papel','aux'));await loadData();render(true);toast('Auxiliar removido')})}
function remConvite(email){act(async()=>{await q(sb.from('convites_staff').delete().eq('email',email).eq('modalidade',S.mod));await loadData();render(true);toast('Removido')})}
function gContratos(){const D=S.D,cfg=D.cfg||{contrato_texto:'',contrato_versao:1};const at=ativos();const ok=at.filter(a=>contratoOk(a,cfg));const pct=at.length?Math.round(ok.length/at.length*100):0;
  return `<div class="h1 mt8">Contratos</div><div class="card mt12"><div class="row" style="justify-content:space-between"><b>${ok.length} de ${at.length} aceitos</b><span>${pct}%</span></div><div class="bar mt8"><i style="width:${pct}%"></i></div><p class="mut tiny mt8">Versão atual do contrato: ${cfg.contrato_versao}${cfg.contrato_atualizado_em?` • alterado em ${dataCurta(cfg.contrato_atualizado_em)}`:''}. Quem não aceitar em 15 dias fica com o app bloqueado só no contrato.</p></div>
  <div class="sec-t">Falta aceitar</div>${at.filter(a=>!contratoOk(a,cfg)).map(a=>`<div class="li"><div class="av" style="width:34px;height:34px;font-size:11px">${initials(a.nome)}</div><div class="grow">${esc(a.nome)}<small>${a.resp_nome?'Aceite pelo responsável: '+esc(a.resp_nome):'Aceite pelo próprio aluno'}${!a.user_id?' • ainda sem login':''}</small></div>${prazoContrato(a)&&Date.now()>Date.parse(prazoContrato(a))?'<span class="badge" style="background:rgba(255,90,90,.15);color:#ff7a7a">Bloqueado</span>':`<span class="badge b-warn">até ${dataCurta(prazoContrato(a))||'—'}</span>`}</div>`).join('')||'<div class="empty">Todos aceitaram.</div>'}
  <div class="sec-t">Aceitos</div>${ok.map(a=>`<div class="li"><div class="grow">${esc(a.nome)}<small>Aceito por ${esc(a.contrato_aceito_por||'')} em ${dataHora(a.contrato_aceito_em)}</small></div><span class="badge b-ok">Aceito</span></div>`).join('')||'<div class="empty">Ninguém ainda.</div>'}
  <div class="sec-t">Texto do contrato</div><textarea class="in" id="ct_txt" style="min-height:260px">${esc(cfg.contrato_texto)}</textarea>
  <button class="btn mt8" onclick="salvarContrato()">Salvar texto</button><p class="mut tiny mt8">Ao mudar o texto, todos os alunos têm 15 dias para aceitar a nova versão. Depois disso, o app de quem não aceitou fica bloqueado, só com a tela do contrato.</p>`}
function salvarContrato(){const t=$('#ct_txt').value.trim();if(!t){toast('O contrato não pode ficar vazio',true);return}if(t===(S.D.cfg||{}).contrato_texto){toast('Nenhuma alteração',true);return}
  act(async()=>{await q(sb.from('config').update({contrato_texto:t}).eq('modalidade',S.mod));await loadData();render(true);toast('Contrato atualizado. Os alunos têm 15 dias para aceitar.')})}

/* ---------- PWA ---------- */
if('serviceWorker' in navigator&&location.protocol==='https:'){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}

/* Computador compartilhado: sai sozinho depois de 10 minutos sem uso (só na tela de computador) */
(function(){let ult=Date.now(),avisou=false;const mexeu=()=>{ult=Date.now();avisou=false};
  ['pointerdown','keydown','wheel','touchstart'].forEach(ev=>document.addEventListener(ev,mexeu,{passive:true}));
  setInterval(()=>{if(!S.sess||!DESK())return;const parado=Date.now()-ult;
    if(parado>=10*60*1000){toast('Você saiu da conta por inatividade');sair()}
    else if(parado>=9*60*1000&&!avisou){avisou=true;toast('Sem uso há 9 minutos: o app vai sair da conta em 1 minuto')}},15000)})();
boot();
