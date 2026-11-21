// Syntropic Studio · núcleo do briefing e do contrato (navegador + Worker + testes).
// Refeito em 19/11/2026 (pedido do Henrique): o cliente escolhe serviços avulsos ou um pacote, e o briefing, o contrato e
// o .md saem completos para cada serviço escolhido. As utilidades (validação de CPF/CNPJ, máscaras, valores por extenso,
// markdown seguro, SHA-256) são as mesmas dos geradores originais, já testadas.

/**
 * Catálogo: a fonte única dos preços (a página de Serviço lê daqui por src/config/precos.ts).
 * - Os itens de cada serviço são a redação do contrato (objeto); os textos de venda ficam em src/config/precos.ts.
 * - Pacotes: aplicados sozinhos quando a escolha é exatamente o conjunto deles.
 * - A condição de lançamento (R$ 990) só entra pelo link que a Syntropic envia (lancamento=1) e não aparece no site.
 * - A CONTRATADA é quem responde legalmente pelo contrato hoje (pessoa física, enquanto o CNPJ não sai). Quando houver CNPJ,
 *   troque `contratada` (tipo 'pj', razão social e CNPJ em DOC_CONTRATADA) e o contrato passa a sair no nome da empresa.
 */
export const CONFIG = {
  contratada: {
    tipo: 'pf',
    nome: 'Henrique Borges',
    marca: 'Syntropic Studio',
    cidadeUF: 'Passos/MG',
    email: 'contato@syntropicstudio.com.br',
  },
  servicos: {
    site: {
      nome: 'Site', valor: 1190,
      itens: [
        'criação de site completo, adaptado a celulares, com página inicial, uma página para cada serviço principal informado no briefing, página sobre, perguntas frequentes e contato',
        'botão direto para o WhatsApp da CONTRATANTE em todas as páginas, com mensagem pronta',
        'organização e revisão dos textos e das imagens fornecidos pela CONTRATANTE',
        'configuração de domínio e de certificado de segurança (HTTPS)',
        'publicação do site e entrega dos acessos',
      ],
    },
    google: {
      nome: 'Perfil no Google', valor: 490,
      itens: [
        'criação ou revisão do Perfil da Empresa no Google da CONTRATANTE',
        'cadastro de categoria, serviços, horários, fotos e endereço ou área de atendimento, conforme as informações do briefing',
        'ligação do perfil ao site e ao WhatsApp da CONTRATANTE, quando existirem',
      ],
    },
    whatsapp: {
      nome: 'WhatsApp Business', valor: 1390,
      itens: [
        'configuração do perfil comercial no aplicativo WhatsApp Business da CONTRATANTE',
        'mensagens automáticas de boas-vindas e de ausência',
        'respostas rápidas para as perguntas frequentes informadas no briefing',
        'criação do catálogo com até 30 (trinta) produtos ou serviços, com os nomes, preços, descrições e fotos fornecidos pela CONTRATANTE',
        'etiquetas para organizar os clientes',
      ],
    },
  },
  ordem: ['site', 'google', 'whatsapp'],
  pacotes: {
    essencial: { nome: 'Essencial', servicos: ['site', 'google'], valor: 1490 },
    completo: { nome: 'Completo', servicos: ['site', 'google', 'whatsapp'], valor: 2690 },
  },
  mensalidadePadrao: 149,
  // Condição de lançamento (decisão do fundador, 13/11/2026): só o Essencial, para os 5 primeiros clientes.
  lancamento: { pacote: 'essencial', valor: 990, vagas: 5 },
  // Prazo padrão do contrato quando o link não traz outro (dias úteis, contados do pagamento e do recebimento dos materiais).
  prazoPadrao: 15, // 15 dias úteis (decisão do Henrique, 19/11/2026)
};

/** Serviços válidos, na ordem do catálogo e sem repetição. */
export function normalizaServicos(lista, cfg = CONFIG) {
  const pedidos = Array.isArray(lista) ? lista : String(lista ?? '').split(',');
  const limpos = pedidos.map((x) => String(x).trim().toLowerCase());
  return cfg.ordem.filter((id) => limpos.includes(id));
}

/** Pacote que corresponde exatamente à escolha, se houver. */
export function pacoteDaEscolha(servicos, cfg = CONFIG) {
  for (const [id, p] of Object.entries(cfg.pacotes)) {
    if (p.servicos.length === servicos.length && p.servicos.every((s) => servicos.includes(s))) return { id, ...p };
  }
  return null;
}

/** Valores do plano: soma dos avulsos, pacote (quando a escolha bate) e condição de lançamento (só pelo link). */
export function valorDoPlano(termos, cfg = CONFIG) {
  const servicos = normalizaServicos(termos.servicos, cfg);
  const soma = servicos.reduce((t, id) => t + cfg.servicos[id].valor, 0);
  const pacote = pacoteDaEscolha(servicos, cfg);
  const tabela = pacote ? pacote.valor : soma;
  const lancamento = !!termos.lancamento && pacote?.id === cfg.lancamento.pacote;
  const total = lancamento ? cfg.lancamento.valor : tabela;
  return { servicos, soma, pacote, tabela, total, lancamento, economia: soma - total };
}

/** Compatibilidade com o modelo anterior: valor do contrato a partir dos termos. */
export const valorDoPacote = (termos, cfg = CONFIG) => valorDoPlano(termos, cfg).total;

// ---------- utilidades ----------
export const soDigitos = (s) => String(s ?? '').replace(/\D+/g, '');

export function validaCPF(v) {
  const c = soDigitos(v);
  if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
  for (const t of [9, 10]) {
    let s = 0;
    for (let i = 0; i < t; i++) s += Number(c[i]) * (t + 1 - i);
    const dv = ((s * 10) % 11) % 10;
    if (dv !== Number(c[t])) return false;
  }
  return true;
}

export function validaCNPJ(v) {
  const c = soDigitos(v);
  if (c.length !== 14 || /^(\d)\1{13}$/.test(c)) return false;
  const calc = (len) => {
    const pesos = len === 12 ? [5,4,3,2,9,8,7,6,5,4,3,2] : [6,5,4,3,2,9,8,7,6,5,4,3,2];
    let s = 0;
    for (let i = 0; i < len; i++) s += Number(c[i]) * pesos[i];
    const r = s % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return calc(12) === Number(c[12]) && calc(13) === Number(c[13]);
}

export function validaDoc(v) {
  const n = soDigitos(v).length;
  if (n === 11) return validaCPF(v);
  if (n === 14) return validaCNPJ(v);
  return false;
}

export function mascaraDoc(v) {
  const c = soDigitos(v).slice(0, 14);
  if (c.length <= 11) {
    return c.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  return c.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d{1,2})$/, '$1-$2');
}

/** CPF com o meio à mostra (padrão de publicação da LGPD): •••.123.456-••. Sem asterisco, que o texto do contrato lê como negrito. CNPJ é público e vai inteiro. */
export function mascaraParcial(v) {
  const c = soDigitos(v);
  if (c.length === 11) return `•••.${c.slice(3, 6)}.${c.slice(6, 9)}-••`;
  if (c.length === 14) return mascaraDoc(c);
  return v ? '[documento]' : '';
}

export function mascaraTelefone(v) {
  let c = soDigitos(v);
  if (c.startsWith('55') && c.length > 11) c = c.slice(2);
  c = c.slice(0, 11);
  if (c.length <= 2) return c.length ? `(${c}` : '';
  if (c.length <= 6) return `(${c.slice(0, 2)}) ${c.slice(2)}`;
  if (c.length <= 10) return `(${c.slice(0, 2)}) ${c.slice(2, 6)}-${c.slice(6)}`;
  return `(${c.slice(0, 2)}) ${c.slice(2, 7)}-${c.slice(7)}`;
}

export const telefoneValido = (v) => { const n = soDigitos(v).replace(/^55(?=\d{10,11}$)/, '').length; return n === 10 || n === 11; };

// moeda: aceita "1.490,00", "1490", 1490 → número
export function parseMoeda(v) {
  if (typeof v === 'number') return v;
  const s = String(v ?? '').trim();
  if (!s) return 0;
  if (/,/.test(s)) return Number(s.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')) || 0;
  return Number(s.replace(/[^\d.]/g, '')) || 0;
}
export const moeda = (n) => Number(n || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function mascaraMoeda(v) {
  const c = soDigitos(v).replace(/^0+(?=\d)/, '');
  if (!c) return '';
  return moeda(Number(c) / 100);
}

export const dataBR = (d = new Date()) => new Date(d).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
export const dataHoraBR = (d = new Date()) => new Date(d).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });

export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

// Markdown mínimo e seguro (escapa tudo antes de formatar), para exibir briefing e contrato.
export function mdParaHtml(md) {
  const linhas = String(md ?? '').split('\n');
  let html = '', lista = false;
  const inline = (t) => escapeHtml(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const fechaLista = () => { if (lista) { html += '</ul>'; lista = false; } };
  for (const l of linhas) {
    if (/^#\s/.test(l)) { fechaLista(); html += `<h1>${inline(l.slice(2))}</h1>`; }
    else if (/^##\s/.test(l)) { fechaLista(); html += `<h2>${inline(l.slice(3))}</h2>`; }
    else if (/^\s*-\s/.test(l)) {
      if (!lista) { html += '<ul>'; lista = true; }
      const sub = /^\s{2,}-/.test(l);
      html += `<li${sub ? ' class="sub"' : ''}>${inline(l.replace(/^\s*-\s/, ''))}</li>`;
    }
    else if (/^---\s*$/.test(l)) { fechaLista(); html += '<hr>'; }
    else if (!l.trim()) { fechaLista(); }
    else { fechaLista(); html += `<p>${inline(l)}</p>`; }
  }
  fechaLista();
  return html;
}

// ---------- BRIEFING ----------
// Campos por serviço: o formulário só mostra (e o .md só traz) as partes dos serviços escolhidos.
export const CAMPOS_COMUNS = ['empresa', 'oquee', 'servicos', 'hero_servico', 'publico', 'diferenciais', 'whats', 'endereco', 'horario', 'redes', 'logo'];
export const CAMPOS_SITE = ['frases', 'sobre_voce', 'depoimentos', 'precos', 'tom', 'foto_fachada', 'foto_equipe', 'foto_trabalhos', 'foto_estrutura', 'foto_nenhuma', 'cores', 'estilo', 'referencia'];
export const CAMPOS_GOOGLE = ['g_perfil', 'g_link', 'g_categoria', 'g_atendimento', 'g_area', 'g_email'];
export const CAMPOS_WHATSAPP = ['w_numero', 'w_app', 'w_boas_vindas', 'w_ausencia', 'w_faq', 'w_catalogo', 'w_etiquetas'];
export const CAMPOS_FINAIS = ['nao_fazer', 'extras', 'resp_nome', 'resp_email', 'lgpd'];
export const CAMPOS_BRIEFING = [...CAMPOS_COMUNS, ...CAMPOS_SITE, ...CAMPOS_GOOGLE, ...CAMPOS_WHATSAPP, ...CAMPOS_FINAIS];

const FOTOS = { foto_fachada: 'fachada, loja ou consultório', foto_equipe: 'equipe trabalhando', foto_trabalhos: 'trabalhos prontos ou antes e depois', foto_estrutura: 'estrutura interna ou equipamentos' };
const LONGOS = new Set(['w_catalogo', 'w_faq', 'servicos', 'extras']);

export function limpaBriefing(raw = {}, servicosPlano = []) {
  const d = {};
  for (const k of CAMPOS_BRIEFING) {
    const v = raw[k];
    if (k.startsWith('foto_') || k === 'lgpd') d[k] = v === true || v === 'on' || v === 'true';
    else d[k] = String(v ?? '').slice(0, LONGOS.has(k) ? 8000 : 4000).trim();
  }
  d.plano = normalizaServicos(raw.plano ?? servicosPlano);
  return d;
}

/** Quantos itens o catálogo informado tem (uma linha por item). */
export const contaCatalogo = (txt) => String(txt ?? '').split('\n').map((x) => x.trim()).filter(Boolean).length;

export function gerarBriefingMd(d, meta = {}) {
  const VAZIO = '(não informado)';
  const c = (n) => (d[n] ? d[n] : VAZIO);
  const plano = normalizaServicos(d.plano?.length ? d.plano : meta.servicos || []);
  const tem = (id) => plano.includes(id);
  const lista = (txt, recuo = '  ') => (txt || '').split('\n').map((x) => x.trim()).filter(Boolean).map((x) => `${recuo}- ${x.replace(/^-\s*/, '')}`).join('\n') || `${recuo}- ${VAZIO}`;
  const nomes = plano.map((id) => CONFIG.servicos[id].nome);
  const pac = pacoteDaEscolha(plano);
  const linhaPlano = plano.length ? `${nomes.join(', ')}${pac ? ` (pacote ${pac.nome})` : ''}` : 'ainda não escolhidos (conversar antes do contrato)';
  const protocolo = meta.protocolo ? `\n- Protocolo: ${meta.protocolo}` : '';
  const contrato = meta.contrato ? `\n- Contrato: nº ${meta.contrato}` : '\n- Contrato: ainda não assinado';
  const s = [];

  s.push(`# Briefing: ${c('empresa')}

- Enviado em: ${meta.data || dataHoraBR()}${protocolo}${contrato}
- Serviços: ${linhaPlano}
- Responsável: ${c('resp_nome')}${d.resp_email ? ` (${d.resp_email})` : ''}
- Consentimento LGPD: ${d.lgpd ? 'sim, aceito no envio' : 'não registrado'}

## A empresa
- Nome: ${c('empresa')}
- O que faz: ${c('oquee')}
- Serviço ou produto que mais dá retorno: ${c('hero_servico')}
- Serviços e produtos:
${lista(d.servicos)}
- Cliente ideal: ${c('publico')}
- Diferenciais: ${c('diferenciais')}

## Contato
- WhatsApp dos clientes: ${c('whats')}
- Endereço: ${c('endereco')}
- Horário de funcionamento: ${c('horario')}
- Redes: ${c('redes')}
- Logo: ${c('logo')}`);

  if (tem('site')) {
    const fotos = Object.keys(FOTOS).filter((k) => d[k]).map((k) => FOTOS[k]).join(', ') || 'nenhuma por enquanto (usar banco de imagens, sem custo para o cliente)';
    s.push(`## Site: textos e tom
- Frases e slogans do cliente: ${c('frases')}
- Apresentação pessoal: ${c('sobre_voce')}
- Depoimentos: ${c('depoimentos')}
- Preços no site: ${c('precos')}
- Tom de escrita: ${c('tom')}

## Site: visual e fotos
- Fotos disponíveis: ${fotos}
- Cores: ${c('cores')}
- Estilo: ${c('estilo')}
- Referência de site: ${c('referencia')}`);
  }

  if (tem('google')) {
    s.push(`## Perfil no Google
- Situação do perfil: ${c('g_perfil')}
- Link do perfil: ${c('g_link')}
- Categoria principal: ${c('g_categoria')}
- Atendimento: ${c('g_atendimento')}
- Cidades ou bairros atendidos: ${c('g_area')}
- Conta Google da empresa (e-mail): ${c('g_email')}`);
  }

  if (tem('whatsapp')) {
    const n = contaCatalogo(d.w_catalogo);
    s.push(`## WhatsApp Business
- Número que será configurado: ${d.w_numero || d.whats || VAZIO}
- Aplicativo usado hoje: ${c('w_app')}
- Mensagem de boas-vindas: ${c('w_boas_vindas')}
- Mensagem de ausência: ${c('w_ausencia')}
- Perguntas frequentes e respostas:
${lista(d.w_faq)}
- Catálogo (${n} ${n === 1 ? 'item' : 'itens'}${n > 30 ? ', ACIMA DOS 30 DO CONTRATO: combinar o excedente' : ''}):
${lista(d.w_catalogo)}
- Etiquetas: ${c('w_etiquetas')}`);
  }

  const naoItens = (d.nao_fazer || '').split('\n').map((x) => x.trim()).filter(Boolean);
  if (naoItens.length) s.push(`## NÃO FAZER (regra dura)\n${naoItens.map((x) => `- ${x.replace(/^-\s*/, '')}`).join('\n')}`);
  if ((d.extras || '').trim()) s.push(`## Extras do cliente\n${d.extras}`);

  // instruções para a equipe: uma por serviço escolhido
  const inst = [];
  if (tem('site')) inst.push(`### Site (Claude Code)
Gerar site completo (build estático) com: página inicial com chamada direta para o WhatsApp (link wa.me com mensagem pronta), uma página para cada serviço principal (cada uma com botão de WhatsApp), página sobre, perguntas frequentes e contato; na página inicial, os serviços com o principal em destaque, prova social (depoimentos ou nota do Google), apresentação, mapa e horário, rodapé com contato. Feito primeiro para o celular, abrindo em menos de 1 s, com imagens otimizadas. Respeitar TOM, CORES, ESTILO e principalmente a seção NÃO FAZER. Onde o cliente deixou "${VAZIO}", criar com bom senso no tom definido e marcar [SUGESTÃO: REVISAR COM CLIENTE].`);
  if (tem('google')) inst.push(`### Perfil no Google (equipe)
1. Confirmar o acesso ao perfil (ou criá-lo com o e-mail da empresa) e iniciar a verificação, se faltar.
2. Preencher categoria, serviços, horários, telefone/WhatsApp, site e endereço ou área de atendimento exatamente como no briefing.
3. Subir as fotos recebidas (fachada, equipe, trabalhos). Nunca inventar avaliações nem pedir avaliação em troca de vantagem.
4. Conferir que site, Google e WhatsApp dizem a mesma coisa (nome, horário, endereço, telefone).`);
  if (tem('whatsapp')) inst.push(`### WhatsApp Business (equipe)
1. Confirmar que o número usa o aplicativo WhatsApp Business (migrar do comum sem perder conversas, se preciso).
2. Perfil comercial: nome, categoria, descrição, horário, endereço, e-mail e site.
3. Boas-vindas, ausência e respostas rápidas com os textos do briefing (revisar a ortografia sem mudar o sentido).
4. Catálogo: até 30 itens, com nome, preço, descrição e foto. Acima disso, combinar antes.
5. Etiquetas e uma explicação curta de uso para o cliente. Nada de assistente de IA, a menos que esteja no contrato.`);
  if (inst.length) s.push(`## Instruções para a equipe\n\n${inst.join('\n\n')}`);

  return `${s.join('\n\n')}\n`;
}

// ---------- CONTRATO ----------
/**
 * Termos comerciais do contrato, lidos do endereço da página:
 * - servicos=site,google,whatsapp (o que o cliente marcou; o valor é sempre recalculado aqui, nunca vem do navegador);
 * - pagamento=vista|entrada e mensal=1 (escolhas do cliente);
 * - entrada, prazo, lancamento=1 e ia=1 só vêm no link que a Syntropic envia.
 * Links antigos com pacote=essencial|completo continuam valendo.
 */
export function termosDoLink(params, cfg = CONFIG) {
  const g = (k) => (params.get ? params.get(k) : params[k]) || '';
  let servicos = normalizaServicos(g('servicos'), cfg);
  if (!servicos.length && cfg.pacotes[g('pacote')]) servicos = [...cfg.pacotes[g('pacote')].servicos];
  if (!servicos.length) return null;
  const pagamento = g('pagamento') === 'entrada' ? 'entrada' : 'vista';
  let entrada = Number(g('entrada')) || 50;
  if (!(entrada >= 10 && entrada <= 90)) entrada = 50;
  const prazo = Math.min(60, Math.max(3, Number(g('prazo')) || cfg.prazoPadrao));
  const mensal = g('mensal') === '1' && servicos.includes('site'); // a assistência acompanha o site
  const lancamento = g('lancamento') === '1' && pacoteDaEscolha(servicos, cfg)?.id === cfg.lancamento.pacote;
  const sig = /^[\w-]{10,64}$/.test(g('sig')) ? g('sig') : '';
  return { servicos, pagamento, entrada, prazo, mensal, ia: g('ia') === '1', lancamento, sig };
}

/**
 * Condições especiais (lançamento, prazo, entrada e assistente) só valem com a assinatura (sig) que a Syntropic gera
 * com o segredo LINK_SECRET do Worker (scripts/link-condicao.mjs). Sem ela, quem editasse o endereço ganharia desconto.
 * A assinatura cobre também os serviços: se o cliente trocar o plano, as condições do link deixam de valer.
 */
export function temCondicaoEspecial(t, cfg = CONFIG) {
  return !!t && !!(t.lancamento || t.ia || t.prazo !== cfg.prazoPadrao || t.entrada !== 50);
}
export function semCondicaoEspecial(t, cfg = CONFIG) {
  return t && { ...t, lancamento: false, ia: false, prazo: cfg.prazoPadrao, entrada: 50, sig: '' };
}
export function textoDaCondicao(t) {
  return ['v1', [...t.servicos].sort().join(','), t.lancamento ? 1 : 0, t.prazo, t.entrada, t.ia ? 1 : 0].join('|');
}
export async function assinarCondicao(t, segredo) {
  const chave = await crypto.subtle.importKey('raw', new TextEncoder().encode(segredo), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', chave, new TextEncoder().encode(textoDaCondicao(t))));
  return btoa(String.fromCharCode(...mac)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').slice(0, 22);
}

/** Os termos de volta em endereço (para levar a escolha de uma página a outra sem perder nada). */
export function termosParaLink(t) {
  const p = new URLSearchParams({ servicos: t.servicos.join(','), pagamento: t.pagamento });
  if (t.mensal) p.set('mensal', '1');
  if (t.entrada && t.entrada !== 50) p.set('entrada', String(t.entrada));
  if (t.prazo && t.prazo !== CONFIG.prazoPadrao) p.set('prazo', String(t.prazo));
  if (t.lancamento) p.set('lancamento', '1');
  if (t.ia) p.set('ia', '1');
  if (t.sig) p.set('sig', t.sig);
  return p.toString();
}

export const CAMPOS_CLIENTE = ['c_tipo', 'c_nome', 'c_doc', 'c_rep_nome', 'c_rep_cpf', 'c_end', 'c_cidade', 'c_email', 'c_whats', 'portfolio'];

export function limpaCliente(raw = {}) {
  const d = {};
  for (const k of CAMPOS_CLIENTE) {
    const v = raw[k];
    if (k === 'portfolio') d[k] = v === true || v === 'on' || v === 'true';
    else d[k] = String(v ?? '').slice(0, 300).trim();
  }
  d.c_tipo = d.c_tipo === 'pj' ? 'pj' : 'pf';
  return d;
}

export function validarCliente(d) {
  const e = {};
  if (d.c_nome.length < 3) e.c_nome = d.c_tipo === 'pj' ? 'Informe a razão social.' : 'Informe o nome completo.';
  if (d.c_tipo === 'pf' && !validaCPF(d.c_doc)) e.c_doc = 'CPF inválido. Confira os números.';
  if (d.c_tipo === 'pj') {
    if (!validaCNPJ(d.c_doc)) e.c_doc = 'CNPJ inválido. Confira os números.';
    if (d.c_rep_nome.length < 3) e.c_rep_nome = 'Informe o nome de quem assina pela empresa.';
    if (!validaCPF(d.c_rep_cpf)) e.c_rep_cpf = 'CPF inválido. Confira os números.';
  }
  if (d.c_end.length < 8) e.c_end = 'Informe o endereço completo.';
  if (d.c_cidade.length < 3) e.c_cidade = 'Informe a cidade e o estado.';
  if (d.c_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.c_email)) e.c_email = 'E-mail inválido.';
  if (!telefoneValido(d.c_whats)) e.c_whats = 'Confira o número com DDD.';
  return e;
}

export const numeroContrato = (ano, seq) => `${ano}/${String(seq).padStart(3, '0')}`;

const ORD = ['PRIMEIRA', 'SEGUNDA', 'TERCEIRA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÉTIMA', 'OITAVA', 'NONA', 'DÉCIMA',
  'DÉCIMA PRIMEIRA', 'DÉCIMA SEGUNDA', 'DÉCIMA TERCEIRA', 'DÉCIMA QUARTA', 'DÉCIMA QUINTA', 'DÉCIMA SEXTA', 'DÉCIMA SÉTIMA', 'DÉCIMA OITAVA', 'DÉCIMA NONA', 'VIGÉSIMA'];
const UNID = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZ = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CEN = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
function ate999(n) {
  if (n === 100) return 'cem';
  const c = Math.floor(n / 100), r = n % 100, p = [];
  if (c) p.push(CEN[c]);
  if (r) p.push(r < 20 ? UNID[r] : DEZ[Math.floor(r / 10)] + (r % 10 ? ` e ${UNID[r % 10]}` : ''));
  return p.join(' e ');
}
export function porExtenso(n) {
  n = Math.floor(n);
  if (n === 0) return 'zero';
  const mil = Math.floor(n / 1000), resto = n % 1000, p = [];
  if (mil) p.push(mil === 1 ? 'mil' : `${ate999(mil)} mil`);
  if (resto) p.push(ate999(resto));
  return p.join(resto && (resto < 100 || resto % 100 === 0) ? ' e ' : ' ');
}
export const reaisPorExtenso = (v) => {
  const r = Math.floor(v), c = Math.round((v - r) * 100);
  return `${porExtenso(r)} ${r === 1 ? 'real' : 'reais'}${c ? ` e ${porExtenso(c)} centavos` : ''}`;
};
const valorFmt = (v) => `R$ ${moeda(v)} (${reaisPorExtenso(v)})`;

const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const EXCLUIDO = {
  site: 'a criação de site',
  google: 'a criação ou revisão do Perfil da Empresa no Google',
  whatsapp: 'a configuração do WhatsApp Business (perfil, mensagens automáticas, respostas rápidas, catálogo e etiquetas)',
};

export function gerarContratoMd(cli, termos, opts = {}) {
  const cfg = opts.config || CONFIG;
  const numero = opts.numero || '{{NUMERO}}';
  const data = opts.data || '{{DATA}}';
  const docContratada = opts.docContratada || (cfg.contratada.tipo === 'pj' ? '[CNPJ DA CONTRATADA]' : '[CPF DA CONTRATADA]');
  const v = valorDoPlano(termos, cfg);
  const tem = (id) => v.servicos.includes(id);
  const ent = Math.round(v.total * termos.entrada) / 100;
  let n = 0;
  const cl = (t) => `## CLÁUSULA ${ORD[n++]}. ${t}`;
  const k = () => n; // número da cláusula atual, para os itens (k.1, k.2...)
  const pj = cli.c_tipo === 'pj';
  const qualif = pj
    ? `**${cli.c_nome}**, pessoa jurídica de direito privado, inscrita no CNPJ sob o nº ${mascaraDoc(cli.c_doc)}, com sede em ${cli.c_end}, ${cli.c_cidade}, neste ato representada por **${cli.c_rep_nome}**, CPF nº ${mascaraDoc(cli.c_rep_cpf)}`
    : `**${cli.c_nome}**, pessoa física, inscrita no CPF sob o nº ${mascaraDoc(cli.c_doc)}, residente em ${cli.c_end}, ${cli.c_cidade}`;
  const qualifContratada = cfg.contratada.tipo === 'pj'
    ? `**${cfg.contratada.nome}**, pessoa jurídica de direito privado, inscrita no CNPJ sob o nº ${docContratada}, que atua sob a marca **${cfg.contratada.marca}**, com sede em ${cfg.contratada.cidadeUF}, e-mail ${cfg.contratada.email}`
    : `**${cfg.contratada.nome}**, pessoa física, inscrita no CPF sob o nº ${docContratada}, responsável pela marca **${cfg.contratada.marca}**, com endereço profissional em ${cfg.contratada.cidadeUF}, e-mail ${cfg.contratada.email}`;
  const contato = [cli.c_email && `e-mail ${cli.c_email}`, `WhatsApp ${mascaraTelefone(cli.c_whats)}`].filter(Boolean).join(' e ');
  const s = [];

  s.push(`# Contrato de Prestação de Serviços Digitais`);
  s.push(`**Contrato nº ${numero}**`);
  s.push(`Pelo presente instrumento particular, as partes abaixo qualificadas:`);
  s.push(`**CONTRATADA:** ${qualifContratada}.`);
  s.push(`**CONTRATANTE:** ${qualif}, com ${contato}.`);
  s.push(`Têm entre si justo e contratado o presente Contrato de Prestação de Serviços, que se regerá pelos artigos 593 a 609 do Código Civil (Lei nº 10.406/2002), pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018), pelo Código de Defesa do Consumidor (Lei nº 8.078/1990), no que for aplicável, e pelas cláusulas a seguir.`);

  // 1. objeto: um bloco por serviço escolhido
  s.push(cl('DO OBJETO'));
  s.push(`${k()}.1. O presente contrato tem por objeto a prestação, pela CONTRATADA, dos serviços abaixo${v.pacote ? `, que compõem o pacote **${v.pacote.nome}**` : ''}:`);
  v.servicos.forEach((id, i) => {
    const sv = cfg.servicos[id];
    s.push(`${ROMANOS[i]}. **${sv.nome}**: ${sv.itens.join('; ')}${i === v.servicos.length - 1 ? '.' : ';'}`);
  });
  let item = 2;
  if (termos.ia) s.push(`${k()}.${item++}. O objeto inclui a configuração de assistente virtual para atendimento no WhatsApp, nos termos da cláusula própria deste contrato.`);
  const fora = cfg.ordem.filter((id) => !tem(id)).map((id) => EXCLUIDO[id]);
  fora.push('loja virtual', 'versões em outros idiomas', 'sistemas e aplicativos', 'tráfego pago', 'produção de fotografias');
  if (tem('site')) fora.push('páginas além das previstas neste objeto');
  if (tem('whatsapp')) fora.push('itens de catálogo além dos 30 (trinta) previstos');
  if (!termos.ia) fora.push('assistente virtual ou atendimento automatizado por inteligência artificial');
  s.push(`${k()}.${item}. Não integram este contrato serviços não descritos nesta cláusula, como ${fora.join(', ')}. Tais serviços, se solicitados, serão objeto de orçamento e aditivo próprios, firmados por escrito.`);

  s.push(cl('DO PRAZO DE EXECUÇÃO'));
  s.push(`${k()}.1. A CONTRATADA entregará os serviços em até ${termos.prazo} (${porExtenso(termos.prazo)}) dias úteis, contados a partir da data em que ocorrerem, cumulativamente, o pagamento previsto na cláusula do preço e o recebimento dos materiais necessários (textos, fotografias, logotipo, informações do briefing${tem('whatsapp') ? ' e dados do catálogo' : ''}).`);
  s.push(`${k()}.2. O atraso da CONTRATANTE no envio de materiais, informações, acessos ou aprovações prorroga o prazo de entrega por igual período, sem qualquer ônus para a CONTRATADA.`);
  if (tem('google')) s.push(`${k()}.3. A verificação do Perfil da Empresa depende de procedimentos do Google (como código por correspondência, ligação ou vídeo) e do seu tempo de análise, que não integram o prazo deste contrato.`);

  s.push(cl('DO PREÇO E DA FORMA DE PAGAMENTO'));
  const origem = v.lancamento
    ? `, correspondente à condição de lançamento oferecida aos ${porExtenso(cfg.lancamento.vagas)} primeiros clientes (valor de tabela do pacote: R$ ${moeda(v.tabela)})`
    : v.pacote ? `, correspondente ao pacote ${v.pacote.nome} (soma dos serviços avulsos: R$ ${moeda(v.soma)})` : '';
  s.push(`${k()}.1. Pelos serviços contratados, a CONTRATANTE pagará à CONTRATADA o valor total e fixo de **${valorFmt(v.total)}**${origem}.`);
  s.push(termos.pagamento === 'vista'
    ? `${k()}.2. O pagamento será feito à vista, por Pix, na data da assinatura deste contrato.`
    : `${k()}.2. O pagamento será feito por Pix, em duas parcelas: entrada de **${valorFmt(ent)}**, na data da assinatura deste contrato, e saldo de **${valorFmt(v.total - ent)}**, antes da ${tem('site') ? 'publicação do site' : 'entrega final dos serviços'}.`);
  s.push(`${k()}.3. O atraso no pagamento sujeitará a CONTRATANTE a multa de 2% (dois por cento) sobre o valor em atraso e juros de mora de 1% (um por cento) ao mês, calculados dia a dia (art. 406 do Código Civil e art. 52, § 1º, do Código de Defesa do Consumidor), podendo a CONTRATADA suspender a execução dos serviços até a regularização, mediante aviso prévio.`);
  s.push(`${k()}.4. A CONTRATADA fornecerá recibo de cada pagamento recebido.`);
  s.push(`${k()}.5. O valor ajustado não inclui despesas com serviços de terceiros que exijam contratação em nome da CONTRATANTE${tem('site') ? ', como o registro de domínio, quando houver,' : ','} as quais serão previamente informadas.`);

  s.push(cl('DAS OBRIGAÇÕES DA CONTRATADA'));
  s.push(`${k()}.1. Constituem obrigações da CONTRATADA:`);
  s.push(`I. executar os serviços com zelo, boa técnica e dentro do prazo ajustado;`);
  s.push(`II. manter a CONTRATANTE informada sobre o andamento dos trabalhos;`);
  s.push(`III. guardar sigilo sobre as informações comerciais e os dados recebidos, utilizando-os exclusivamente para a execução deste contrato;`);
  s.push(`IV. manter ${tem('site') ? 'domínio, perfis e contas' : 'perfis e contas'} em nome da CONTRATANTE e entregar a ela as respectivas credenciais de acesso ao final dos trabalhos.`);

  s.push(cl('DAS OBRIGAÇÕES DA CONTRATANTE'));
  s.push(`${k()}.1. Constituem obrigações da CONTRATANTE:`);
  const obr = [
    'efetuar os pagamentos nas datas ajustadas',
    'fornecer os materiais, os acessos e as aprovações solicitados em até 5 (cinco) dias úteis',
    'garantir que detém os direitos sobre textos, imagens, marcas e demais conteúdos que fornecer, respondendo exclusivamente por eventual violação de direitos de terceiros',
    `responder pela veracidade das informações comerciais divulgadas, tais como preços, ofertas e horários${tem('whatsapp') ? ', inclusive as do catálogo' : ''}`,
  ];
  if (tem('google')) obr.push('acompanhar e concluir, quando solicitada pelo Google, a verificação do Perfil da Empresa');
  if (tem('whatsapp')) obr.push('manter o número de WhatsApp ativo, com o aplicativo WhatsApp Business, e aceitar em seu nome os termos de uso da plataforma');
  obr.forEach((o, i) => s.push(`${ROMANOS[i]}. ${o}${i === obr.length - 1 ? '.' : ';'}`));

  s.push(cl('DAS REVISÕES, DO ACEITE E DA GARANTIA'));
  s.push(`${k()}.1. Estão incluídas 2 (duas) rodadas de revisão de conteúdo e de ajustes${tem('site') ? ' visuais' : ''}.`);
  s.push(`${k()}.2. Considera-se aceita a entrega se a CONTRATANTE não apresentar manifestação em até 5 (cinco) dias úteis após o recebimento ${tem('site') ? 'do link de demonstração' : 'da comunicação de entrega'}.`);
  s.push(`${k()}.3. A CONTRATADA garante a correção de falhas técnicas pelo prazo de 30 (trinta) dias após a entrega, sem prejuízo da garantia legal prevista no art. 26 do Código de Defesa do Consumidor. A garantia não abrange alterações feitas por terceiros, mudanças de escopo ou conteúdos novos.`);

  s.push(cl('DA PROPRIEDADE INTELECTUAL'));
  s.push(`${k()}.1. Quitado integralmente o preço, transferem-se à CONTRATANTE os direitos patrimoniais sobre os materiais criados exclusivamente para este projeto, nos termos da Lei nº 9.610/1998. Ferramentas, bibliotecas, componentes de terceiros e modelos genéricos permanecem regidos por suas licenças próprias.`);
  s.push(cli.portfolio
    ? `${k()}.2. A CONTRATANTE autoriza a CONTRATADA a divulgar o projeto em seu portfólio e redes sociais, com menção ao nome da CONTRATANTE.`
    : `${k()}.2. A CONTRATADA não divulgará o projeto publicamente sem autorização prévia e por escrito da CONTRATANTE.`);

  if (tem('google') || tem('whatsapp')) {
    const plats = [tem('google') && 'o Google', tem('whatsapp') && 'a Meta (WhatsApp)'].filter(Boolean).join(' e ');
    s.push(cl('DAS PLATAFORMAS DE TERCEIROS'));
    s.push(`${k()}.1. ${plats.charAt(0).toUpperCase() + plats.slice(1)} ${tem('google') && tem('whatsapp') ? 'são plataformas' : 'é plataforma'} de terceiros, com regras, prazos e cobranças próprios. Perfis e contas ficam em nome da CONTRATANTE, que aceita os respectivos termos de uso.`);
    s.push(`${k()}.2. A CONTRATADA não responde por suspensões, mudanças de regras, recusa de verificação, instabilidades ou cobranças dessas plataformas, nem pela posição do perfil nas buscas, e não cria nem solicita avaliações falsas ou em troca de vantagens.`);
  }

  if (termos.ia) {
    s.push(cl('DO ASSISTENTE VIRTUAL'));
    s.push(`${k()}.1. O assistente virtual é ferramenta de apoio à equipe da CONTRATANTE e não substitui o atendimento humano. Ele se apresenta como assistente virtual, e a CONTRATANTE, ou pessoa por ela indicada, acompanhará as conversas e poderá assumir o atendimento a qualquer momento.`);
    s.push(`${k()}.2. O assistente não negocia preços, não celebra contratos e não toma decisões comerciais, que permanecem de responsabilidade exclusiva da CONTRATANTE, assim como as informações que fornecer para o seu funcionamento.`);
  }

  if (tem('site')) {
    s.push(cl('DA ASSISTÊNCIA MENSAL'));
    s.push(termos.mensal
      ? `${k()}.1. Fica contratada assistência mensal no valor de **${valorFmt(cfg.mensalidadePadrao)}**, com vencimento todo dia 5 (cinco), por Pix, compreendendo hospedagem, renovação de domínio e certificado, pequenas alterações de conteúdo${tem('google') ? ', atualização do Perfil no Google junto com o site' : ''} e suporte. A assistência poderá ser cancelada pela CONTRATANTE a qualquer tempo, mediante aviso com 30 (trinta) dias de antecedência, sem multa, e não é condição para que o site permaneça no ar.`
      : `${k()}.1. A assistência mensal não foi contratada nesta data e poderá sê-lo posteriormente, mediante aditivo por escrito.`);
    if (termos.mensal) s.push(`${k()}.2. O valor da assistência poderá ser reajustado uma vez a cada 12 (doze) meses, pela variação do IPCA/IBGE do período, com aviso prévio de 30 (trinta) dias.`);
    if (termos.mensal) s.push(`${k()}.3. Cancelada a assistência, a CONTRATADA entregará à CONTRATANTE, em até 10 (dez) dias úteis, os arquivos do site e as orientações para transferir a hospedagem.`);
  }

  s.push(cl('DA PROTEÇÃO DE DADOS PESSOAIS'));
  s.push(`${k()}.1. As partes comprometem-se a cumprir a Lei nº 13.709/2018 (LGPD). A CONTRATADA tratará os dados pessoais recebidos somente para a execução deste contrato, adotará medidas de segurança adequadas e não os compartilhará com terceiros, salvo quando necessário à prestação dos serviços ou por obrigação legal.`);
  s.push(`${k()}.2. Quando a execução dos serviços envolver dados pessoais de clientes da CONTRATANTE${tem('whatsapp') ? ', como no WhatsApp Business,' : ''} a CONTRATADA atuará como operadora, seguindo as instruções da CONTRATANTE, que é a controladora desses dados (arts. 5º, VI e VII, e 39 da LGPD).`);
  s.push(`${k()}.3. Os acessos (logins e senhas) fornecidos pela CONTRATANTE serão usados apenas para a execução dos serviços. Ao final dos trabalhos, a CONTRATANTE poderá alterá-los a qualquer momento.`);
  s.push(`${k()}.4. Os registros da assinatura eletrônica (nome, documento, data, hora, endereço IP e imagem da assinatura) são guardados unicamente como prova da celebração deste contrato. Pedidos sobre dados pessoais podem ser feitos pelo e-mail ${cfg.contratada.email}.`);

  s.push(cl('DOS RESULTADOS'));
  s.push(`${k()}.1. A CONTRATADA obriga-se pela execução dos serviços descritos no objeto, não garantindo volume de vendas, número de clientes ou posição em mecanismos de busca, que dependem de fatores alheios ao seu controle. Esta cláusula não afasta a responsabilidade por dolo ou culpa grave nem os direitos assegurados ao consumidor pela legislação.`);

  s.push(cl('DA RESCISÃO E DO DIREITO DE ARREPENDIMENTO'));
  s.push(`${k()}.1. Qualquer das partes poderá rescindir este contrato mediante comunicação por escrito. Nesse caso, serão devidos os serviços efetivamente executados até a data da rescisão, de forma proporcional ao valor total, e restituídos, em até 10 (dez) dias úteis, os valores pagos por serviços não iniciados.`);
  s.push(`${k()}.2. Se a contratação ocorrer fora do estabelecimento da CONTRATADA, inclusive por meio eletrônico, a CONTRATANTE pessoa física poderá desistir do contrato no prazo de 7 (sete) dias a contar da assinatura, com devolução integral dos valores pagos (art. 49 do Código de Defesa do Consumidor).`);
  s.push(`${k()}.3. Nenhuma das partes responderá por atrasos decorrentes de caso fortuito ou força maior (art. 393 do Código Civil), bem como por instabilidades de serviços de terceiros, como Google, Meta e provedores de hospedagem.`);

  s.push(cl('DA VIGÊNCIA'));
  s.push(`${k()}.1. Este contrato vigora a partir da assinatura até a conclusão e o aceite dos serviços contratados${termos.mensal ? ' e, quanto à assistência mensal, por prazo indeterminado, até o seu cancelamento' : ''}.`);

  s.push(cl('DAS COMUNICAÇÕES'));
  s.push(`${k()}.1. São canais oficiais de comunicação entre as partes os contatos indicados na qualificação acima. As mensagens trocadas por esses canais valem como notificação.`);

  s.push(cl('DAS DISPOSIÇÕES GERAIS'));
  s.push(`${k()}.1. A tolerância de uma das partes quanto ao descumprimento de qualquer cláusula não implica renúncia ou novação.`);
  s.push(`${k()}.2. Se alguma cláusula for considerada inválida, as demais permanecem válidas.`);
  s.push(`${k()}.3. Nenhuma das partes poderá ceder ou transferir este contrato a terceiros sem a concordância, por escrito, da outra.`);
  s.push(`${k()}.4. Este contrato representa todo o acordo entre as partes sobre o seu objeto e só poderá ser alterado por aditivo escrito, inclusive eletrônico.`);

  s.push(cl('DA ASSINATURA E DAS VIAS'));
  s.push(`${k()}.1. Este contrato é firmado em 2 (duas) vias de igual teor e forma, podendo ser assinado de próprio punho ou eletronicamente.`);
  s.push(`${k()}.2. As partes reconhecem a validade da assinatura eletrônica realizada na página da ${cfg.contratada.marca}, que registra nome, documento, data, hora, endereço IP e o código de verificação do texto, nos termos do art. 10, § 2º, da Medida Provisória nº 2.200-2/2001 e do art. 107 do Código Civil. Qualquer alteração no texto modifica o código de verificação.`);

  s.push(cl('DO FORO'));
  s.push(`${k()}.1. Fica eleito o foro da comarca do domicílio da CONTRATANTE para dirimir quaisquer controvérsias oriundas deste contrato, com renúncia a qualquer outro, por mais privilegiado que seja.`);

  s.push(`E, por estarem assim justas e contratadas, as partes assinam o presente instrumento.`);
  s.push(`${cfg.contratada.cidadeUF.replace(/\/(\w+)$/, ' ($1)')}, ${data}.`);
  return s.join('\n\n');
}

export const hashTexto = (md) => sha256Hex(md);
export const dataPorExtenso = (d = new Date()) => new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' });


// SHA-256 (Web Crypto: navegador e Worker)
export async function sha256Hex(texto) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function linkWhatsApp(numero, texto) {
  return `https://wa.me/${soDigitos(numero)}?text=${encodeURIComponent(texto)}`;
}
