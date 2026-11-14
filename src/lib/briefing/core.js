// Syntropic Studio · núcleo compartilhado (navegador + Worker + testes)
// Lógica dos geradores originais preservada; correções marcadas com "CORRIGIDO".

export const CONFIG = {
  contratada: {
    nome: 'Henrique Borges',
    marca: 'Syntropic Studio',
    cidadeUF: 'Passos/MG',
    email: 'contato@syntropicstudio.com.br',
  },
  pacotes: {
    essencial: {
      nome: 'Essencial', valor: 1490,
      resumo: 'Site completo e Perfil da Empresa no Google',
      itens: ['criação de site completo, adaptado a celulares, com página inicial, uma página para cada serviço principal informado no briefing, página sobre, perguntas frequentes e contato, e botão direto para o WhatsApp da CONTRATANTE em todas as páginas', 'organização dos textos e das imagens fornecidos', 'criação ou otimização do Perfil da Empresa no Google', 'configuração de domínio e certificado de segurança'],
    },
    completo: {
      nome: 'Completo', valor: 2490,
      resumo: 'Tudo do Essencial, mais WhatsApp Business configurado e 30 dias de ajustes',
      itens: ['todos os serviços do pacote Essencial', 'configuração do WhatsApp Business (perfil, horário, mensagens de boas-vindas e de ausência)', 'respostas prontas para as perguntas frequentes', 'catálogo, agenda e etiquetas no WhatsApp', 'ajustes por 30 (trinta) dias após a entrega'],
    },
  },
  mensalidadePadrao: 149,
  // Condição de lançamento (decisão do fundador, 13/11/2026): só o Essencial, para os 5 primeiros clientes.
  // Entra no contrato quando o link do Henrique traz lancamento=1. Não inclui o WhatsApp Business configurado.
  lancamento: { pacote: 'essencial', valor: 990, vagas: 5 },
};

/** Valor do contrato: o de tabela, ou o da condição de lançamento quando o link a traz. */
export const valorDoPacote = (termos, cfg = CONFIG) =>
  termos.lancamento && termos.pacote === cfg.lancamento.pacote ? cfg.lancamento.valor : cfg.pacotes[termos.pacote].valor;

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
export const CAMPOS_BRIEFING = [
  'empresa','oquee','servicos','hero_servico','publico','diferenciais',
  'whats','endereco','horario','redes','logo',
  'frases','sobre_voce','depoimentos','precos','tom',
  'foto_fachada','foto_equipe','foto_trabalhos','foto_estrutura','foto_nenhuma','cores','estilo','referencia',
  'nao_fazer','extras','resp_nome','resp_email','lgpd',
];

const FOTOS = { foto_fachada: 'fachada/loja', foto_equipe: 'equipe', foto_trabalhos: 'trabalhos prontos', foto_estrutura: 'estrutura interna' };

export function limpaBriefing(raw = {}) {
  const d = {};
  for (const k of CAMPOS_BRIEFING) {
    const v = raw[k];
    if (k.startsWith('foto_') || k === 'lgpd') d[k] = v === true || v === 'on' || v === 'true';
    else d[k] = String(v ?? '').slice(0, 4000).trim();
  }
  return d;
}

export function gerarBriefingMd(d, meta = {}) {
  const VAZIO = '(não informado)';
  const c = (n) => (d[n] ? d[n] : VAZIO);
  const serv = (d.servicos || '').split('\n').filter((x) => x.trim()).map((x) => `  - ${x.trim()}`).join('\n') || `  - ${VAZIO}`;
  const fotos = Object.keys(FOTOS).filter((k) => d[k]).map((k) => FOTOS[k]).join(', ') || 'nenhuma por enquanto (usar banco de imagens)';
  const extras = (d.extras || '').trim() ? `\n## Extras do cliente\n${d.extras}\n` : '';
  const naoItens = (d.nao_fazer || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const nao = naoItens.length ? `\n## NÃO FAZER (regra dura)\n${naoItens.map((x) => `- ${x.replace(/^-\s*/, '')}`).join('\n')}\n` : '';
  const protocolo = meta.protocolo ? `\n- Protocolo: ${meta.protocolo}` : '';
  const contrato = meta.contrato ? `\n- Contrato: nº ${meta.contrato}` : '';
  return `# Briefing do site: ${c('empresa')}

- Enviado em: ${meta.data || dataHoraBR()}${protocolo}${contrato}
- Responsável: ${c('resp_nome')}${d.resp_email ? ` (${d.resp_email})` : ''}
- Consentimento LGPD: ${d.lgpd ? 'sim, aceito no envio' : 'não registrado'}

## Identidade
- Empresa: ${c('empresa')}
- O que faz: ${c('oquee')}
- Serviço principal (o site dá destaque a ele): ${c('hero_servico')}
- Serviços e produtos:
${serv}
- Público-alvo: ${c('publico')}
- Diferenciais: ${c('diferenciais')}

## Contato
- WhatsApp dos clientes: ${c('whats')}
- Endereço: ${c('endereco')}
- Horário: ${c('horario')}
- Redes: ${c('redes')}
- Logo: ${c('logo')}

## Texto e tom
- Frases e slogans do cliente: ${c('frases')}
- Apresentação pessoal: ${c('sobre_voce')}
- Depoimentos: ${c('depoimentos')}
- Preços no site: ${c('precos')}
- Tom de escrita: ${c('tom')}

## Visual e fotos
- Fotos disponíveis: ${fotos}
- Cores: ${c('cores')}
- Estilo: ${c('estilo')}
- Referência de site: ${c('referencia')}
${nao}${extras}
## Instruções para o Claude Code
Gerar site completo (Astro, build estático) com: página inicial com chamada direta para o WhatsApp (link wa.me com mensagem pré-preenchida), uma página para cada serviço principal (cada uma com botão de WhatsApp), página sobre, perguntas frequentes e contato; na página inicial, os serviços com o principal em destaque, prova social (depoimentos ou nota do Google), apresentação pessoal, mapa e horário, rodapé com contato. Mobile-first, abre em menos de 1s, imagens otimizadas. Respeitar TOM, CORES, ESTILO e principalmente a seção NÃO FAZER. Onde o cliente deixou "${VAZIO}", criar com bom senso no tom definido e marcar [SUGESTÃO: REVISAR COM CLIENTE].
`;
}

// ---------- CONTRATO ----------
// Termos comerciais chegam pelo link que o Henrique envia; o cliente preenche só a qualificação.
export function termosDoLink(params) {
  const g = (k) => (params.get ? params.get(k) : params[k]) || '';
  const pacote = ['essencial', 'completo'].includes(g('pacote')) ? g('pacote') : '';
  if (!pacote) return null;
  const pagamento = g('pagamento') === 'entrada' ? 'entrada' : 'vista';
  let entrada = Number(g('entrada')) || 50;
  if (!(entrada >= 10 && entrada <= 90)) entrada = 50;
  const prazo = Math.min(60, Math.max(3, Number(g('prazo')) || 7)); // prazo público: até 7 dias úteis (13/11/2026)
  const lancamento = g('lancamento') === '1' && pacote === CONFIG.lancamento.pacote;
  return { pacote, pagamento, entrada, prazo, mensal: g('mensal') === '1', ia: g('ia') === '1', lancamento };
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

export function gerarContratoMd(cli, termos, opts = {}) {
  const cfg = opts.config || CONFIG;
  const numero = opts.numero || '{{NUMERO}}';
  const data = opts.data || '{{DATA}}';
  const docContratada = opts.docContratada || '[CPF DA CONTRATADA]';
  const pac = cfg.pacotes[termos.pacote];
  const total = valorDoPacote(termos, cfg);
  const ent = Math.round(total * termos.entrada) / 100;
  let n = 0;
  const cl = (t) => `## CLÁUSULA ${ORD[n++]}. ${t}`;
  const pj = cli.c_tipo === 'pj';
  const qualif = pj
    ? `**${cli.c_nome}**, pessoa jurídica de direito privado, inscrita no CNPJ sob o nº ${mascaraDoc(cli.c_doc)}, com sede em ${cli.c_end}, ${cli.c_cidade}, neste ato representada por **${cli.c_rep_nome}**, CPF nº ${mascaraDoc(cli.c_rep_cpf)}`
    : `**${cli.c_nome}**, pessoa física, inscrita no CPF sob o nº ${mascaraDoc(cli.c_doc)}, residente em ${cli.c_end}, ${cli.c_cidade}`;
  const contato = [cli.c_email && `e-mail ${cli.c_email}`, `WhatsApp ${mascaraTelefone(cli.c_whats)}`].filter(Boolean).join(' e ');
  const s = [];

  s.push(`# Contrato de Prestação de Serviços Digitais`);
  s.push(`**Contrato nº ${numero}**`);
  s.push(`Pelo presente instrumento particular, as partes abaixo qualificadas:`);
  s.push(`**CONTRATADA:** **${cfg.contratada.nome}**, pessoa física, inscrita no CPF sob o nº ${docContratada}, responsável pela marca **${cfg.contratada.marca}**, com endereço profissional em ${cfg.contratada.cidadeUF}, e-mail ${cfg.contratada.email}.`);
  s.push(`**CONTRATANTE:** ${qualif}, com ${contato}.`);
  s.push(`Têm entre si justo e contratado o presente Contrato de Prestação de Serviços, que se regerá pelos artigos 593 a 609 do Código Civil (Lei nº 10.406/2002), pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018), pelo Código de Defesa do Consumidor (Lei nº 8.078/1990), no que for aplicável, e pelas cláusulas a seguir.`);

  s.push(cl('DO OBJETO'));
  s.push(`1.1. O presente contrato tem por objeto a prestação, pela CONTRATADA, dos serviços do pacote **${pac.nome}**, que compreende: ${pac.itens.join('; ')}.`);
  if (termos.ia) s.push(`1.2. O objeto inclui a configuração de assistente virtual para atendimento no WhatsApp, nos termos da Cláusula Oitava.`);
  s.push(`${termos.ia ? '1.3' : '1.2'}. Não integram este contrato serviços não descritos nesta cláusula, como ${termos.pacote === 'essencial' ? 'a configuração do WhatsApp Business (perfil, mensagens automáticas, respostas prontas, catálogo, agenda e etiquetas), que integra somente o pacote Completo, ' : ''}loja virtual, páginas além das previstas no item 1.1, versões em outros idiomas, sistemas, aplicativos, tráfego pago ou produção de fotografias. Tais serviços, se solicitados, serão objeto de orçamento e aditivo próprios, firmados por escrito.`);

  s.push(cl('DO PRAZO DE EXECUÇÃO'));
  s.push(`2.1. A CONTRATADA entregará os serviços em até ${termos.prazo} (${porExtenso(termos.prazo)}) dias úteis, contados a partir da data em que ocorrerem, cumulativamente, o pagamento previsto na Cláusula Terceira e o recebimento dos materiais necessários (textos, fotografias, logotipo e informações do briefing).`);
  s.push(`2.2. O atraso da CONTRATANTE no envio de materiais, informações ou aprovações prorroga o prazo de entrega por igual período, sem qualquer ônus para a CONTRATADA.`);

  s.push(cl('DO PREÇO E DA FORMA DE PAGAMENTO'));
  s.push(`3.1. Pelos serviços contratados, a CONTRATANTE pagará à CONTRATADA o valor total e fixo de **${valorFmt(total)}**${termos.lancamento && termos.pacote === cfg.lancamento.pacote ? `, correspondente à condição de lançamento oferecida aos ${porExtenso(cfg.lancamento.vagas)} primeiros clientes (valor de tabela do pacote: R$ ${moeda(pac.valor)}). A condição não inclui a configuração do WhatsApp Business` : ''}.`);
  s.push(termos.pagamento === 'vista'
    ? `3.2. O pagamento será feito à vista, por Pix, na data da assinatura deste contrato.`
    : `3.2. O pagamento será feito por Pix, em duas parcelas: entrada de **${valorFmt(ent)}**, na data da assinatura deste contrato, e saldo de **${valorFmt(total - ent)}**, antes da publicação do site.`);
  s.push(`3.3. O atraso no pagamento sujeitará a CONTRATANTE a multa de 2% (dois por cento) sobre o valor em atraso e juros de mora de 1% (um por cento) ao mês, calculados dia a dia (art. 406 do Código Civil e art. 52, § 1º, do Código de Defesa do Consumidor), podendo a CONTRATADA suspender a execução dos serviços até a regularização, mediante aviso prévio.`);
  s.push(`3.4. O valor ajustado não inclui despesas com serviços de terceiros que exijam contratação em nome da CONTRATANTE, como registro de domínio, quando houver, as quais serão previamente informadas.`);

  s.push(cl('DAS OBRIGAÇÕES DA CONTRATADA'));
  s.push(`4.1. Constituem obrigações da CONTRATADA:`);
  s.push(`I. executar os serviços com zelo, boa técnica e dentro do prazo ajustado;`);
  s.push(`II. manter a CONTRATANTE informada sobre o andamento dos trabalhos;`);
  s.push(`III. guardar sigilo sobre as informações comerciais e os dados recebidos, utilizando-os exclusivamente para a execução deste contrato;`);
  s.push(`IV. registrar domínio, perfis e contas em nome da CONTRATANTE e entregar a ela as respectivas credenciais de acesso ao final dos trabalhos.`);

  s.push(cl('DAS OBRIGAÇÕES DA CONTRATANTE'));
  s.push(`5.1. Constituem obrigações da CONTRATANTE:`);
  s.push(`I. efetuar os pagamentos nas datas ajustadas;`);
  s.push(`II. fornecer os materiais e as aprovações solicitados em até 5 (cinco) dias úteis;`);
  s.push(`III. garantir que detém os direitos sobre textos, imagens, marcas e demais conteúdos que fornecer, respondendo exclusivamente por eventual violação de direitos de terceiros;`);
  s.push(`IV. responder pela veracidade das informações comerciais divulgadas, tais como preços, ofertas e horários.`);

  s.push(cl('DAS REVISÕES, DO ACEITE E DA GARANTIA'));
  s.push(`6.1. Estão incluídas 2 (duas) rodadas de revisão de conteúdo e de ajustes visuais.`);
  s.push(`6.2. Considera-se aceita a entrega se a CONTRATANTE não apresentar manifestação em até 5 (cinco) dias úteis após o recebimento do link de demonstração.`);
  s.push(`6.3. A CONTRATADA garante a correção de falhas técnicas pelo prazo de 30 (trinta) dias após a publicação, sem prejuízo da garantia legal prevista no art. 26 do Código de Defesa do Consumidor. A garantia não abrange alterações feitas por terceiros, mudanças de escopo ou conteúdos novos.`);

  s.push(cl('DA PROPRIEDADE INTELECTUAL'));
  s.push(`7.1. Quitado integralmente o preço, transferem-se à CONTRATANTE os direitos patrimoniais sobre os materiais criados exclusivamente para este projeto, nos termos da Lei nº 9.610/1998. Ferramentas, bibliotecas, componentes de terceiros e modelos genéricos permanecem regidos por suas licenças próprias.`);
  s.push(cli.portfolio
    ? `7.2. A CONTRATANTE autoriza a CONTRATADA a divulgar o projeto em seu portfólio e redes sociais, com menção ao nome da CONTRATANTE.`
    : `7.2. A CONTRATADA não divulgará o projeto publicamente sem autorização prévia e por escrito da CONTRATANTE.`);

  if (termos.ia) {
    s.push(cl('DO ASSISTENTE VIRTUAL'));
    s.push(`8.1. O assistente virtual é ferramenta de apoio à equipe da CONTRATANTE e não substitui o atendimento humano. A CONTRATANTE, ou pessoa por ela indicada, acompanhará as conversas e poderá assumir o atendimento a qualquer momento.`);
    s.push(`8.2. O assistente não negocia preços, não celebra contratos e não toma decisões comerciais, que permanecem de responsabilidade exclusiva da CONTRATANTE, assim como as informações que fornecer para o seu funcionamento.`);
  }

  const cMensal = ORD[n];
  s.push(cl('DA ASSISTÊNCIA MENSAL'));
  s.push(termos.mensal
    ? `${n}.1. Fica contratada assistência mensal no valor de **${valorFmt(cfg.mensalidadePadrao)}**, com vencimento todo dia 5 (cinco), por Pix, compreendendo hospedagem, manutenção, pequenas alterações de conteúdo e suporte. A assistência poderá ser cancelada pela CONTRATANTE a qualquer tempo, mediante aviso com 30 (trinta) dias de antecedência, sem multa, e não é condição para que o site permaneça no ar.`
    : `${n}.1. A assistência mensal não foi contratada nesta data e poderá sê-lo posteriormente, mediante aditivo por escrito.`);

  s.push(cl('DA PROTEÇÃO DE DADOS PESSOAIS'));
  s.push(`${n}.1. As partes comprometem-se a cumprir a Lei nº 13.709/2018 (LGPD). A CONTRATADA tratará os dados pessoais recebidos somente para a execução deste contrato, adotará medidas de segurança adequadas e não os compartilhará com terceiros, salvo quando necessário à prestação dos serviços ou por obrigação legal.`);
  s.push(`${n}.2. Os registros da assinatura eletrônica (nome, documento, data, hora, endereço IP e imagem da assinatura) são guardados unicamente como prova da celebração deste contrato.`);

  s.push(cl('DOS RESULTADOS'));
  s.push(`${n}.1. A CONTRATADA obriga-se pela execução dos serviços descritos no objeto, não garantindo volume de vendas, número de clientes ou posição em mecanismos de busca, que dependem de fatores alheios ao seu controle. Esta cláusula não afasta a responsabilidade por dolo ou culpa grave nem os direitos assegurados ao consumidor pela legislação.`);

  s.push(cl('DA RESCISÃO E DO DIREITO DE ARREPENDIMENTO'));
  s.push(`${n}.1. Qualquer das partes poderá rescindir este contrato mediante comunicação por escrito. Nesse caso, serão devidos os serviços efetivamente executados até a data da rescisão, de forma proporcional ao valor total, e restituídos, em até 10 (dez) dias úteis, os valores pagos por serviços não iniciados.`);
  s.push(`${n}.2. Se a contratação ocorrer fora do estabelecimento da CONTRATADA, inclusive por meio eletrônico, a CONTRATANTE pessoa física poderá desistir do contrato no prazo de 7 (sete) dias a contar da assinatura, com devolução integral dos valores pagos (art. 49 do Código de Defesa do Consumidor).`);
  s.push(`${n}.3. Nenhuma das partes responderá por atrasos decorrentes de caso fortuito ou força maior (art. 393 do Código Civil), bem como por instabilidades de serviços de terceiros, como Google, Meta e provedores de hospedagem.`);

  s.push(cl('DAS COMUNICAÇÕES'));
  s.push(`${n}.1. São canais oficiais de comunicação entre as partes os contatos indicados na qualificação acima. As mensagens trocadas por esses canais valem como notificação.`);

  s.push(cl('DA ASSINATURA E DAS VIAS'));
  s.push(`${n}.1. Este contrato é firmado em 2 (duas) vias de igual teor e forma, podendo ser assinado de próprio punho ou eletronicamente.`);
  s.push(`${n}.2. As partes reconhecem a validade da assinatura eletrônica realizada na página da ${cfg.contratada.marca}, que registra nome, documento, data, hora, endereço IP e o código de verificação do texto, nos termos do art. 10, § 2º, da Medida Provisória nº 2.200-2/2001 e do art. 107 do Código Civil. Qualquer alteração no texto modifica o código de verificação.`);

  s.push(cl('DO FORO'));
  s.push(`${n}.1. Fica eleito o foro da comarca do domicílio da CONTRATANTE para dirimir quaisquer controvérsias oriundas deste contrato, com renúncia a qualquer outro, por mais privilegiado que seja.`);

  s.push(`E, por estarem assim justas e contratadas, as partes assinam o presente instrumento.`);
  s.push(`${cfg.contratada.cidadeUF.replace(/\/(\w+)$/, ' ($1)')}, ${data}.`);
  void cMensal;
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
