import { CONFIG, valorDoPacote, gerarBriefingMd, limpaBriefing, mdParaHtml, linkWhatsApp, dataHoraBR, dataPorExtenso, moeda,
  termosDoLink, limpaCliente, validarCliente, gerarContratoMd, sha256Hex, soDigitos, mascaraTelefone } from './core.js';
import { $, $$, api, LS, baixar, aviso, ligarMascaras, marcarErro, validarCampoBasico, criarAssinatura } from './ui.js';

export function iniciarFormulario() {
const WHATS_STUDIO = '5535984038390'; // WhatsApp Business do site
const K = 'briefing_syntropic', K_PASSO = 'briefing_syntropic_passo', K_ENVIADO = 'briefing_syntropic_enviado', K_INICIO = 'briefing_syntropic_inicio', K_CHAVE = 'briefing_syntropic_chave';
const LIMITE_WHATS = 3500;

const f = $('#f');
  if (!f || f.dataset.iniciado) return; f.dataset.iniciado = '1';
const termos = termosDoLink(new URLSearchParams(location.search));
let docContratada = '[CPF DA CONTRATADA]';
let pad = null, hashModelo = '';

// ---------- passos ativos ----------
for (const el of $$('[data-so-contrato]')) if (!termos) el.hidden = true;
for (const el of $$('[data-sem-contrato]')) if (termos) el.hidden = true;
const passos = $$('[data-passo]', f).filter((s) => termos || !s.hasAttribute('data-so-contrato'));
const TOTAL = passos.length;
if (termos) $('#intro-tempo').textContent = 'Uns 15 minutos pelo celular, já com o contrato. Fotos e logo você manda depois, pelo WhatsApp.';
let atual = 1;

// ---------- coleta e rascunho ----------
function coletar() {
  const d = {};
  for (const el of f.elements) {
    if (!el.name || el.name === 'site_url') continue;
    if (el.type === 'radio') { if (el.checked) d[el.name] = el.value; }
    else if (el.type === 'checkbox') d[el.name] = el.checked;
    else d[el.name] = el.value;
  }
  return d;
}
function restaurar() {
  const d = LS.get(K, {}) || {};
  for (const [k, v] of Object.entries(d)) {
    const els = f.elements[k];
    if (!els || k === 'lgpd') continue;
    if (els instanceof RadioNodeList) { for (const r of els) r.checked = r.value === v; }
    else if (els.type === 'checkbox') els.checked = !!v;
    else els.value = v;
  }
}
let tSalvar, finalizado = false, respAnterior = '';
function salvar() {
  if (finalizado) return; // depois do envio o rascunho não volta (recarregar mostrava o formulário cheio e permitia reenviar)
  LS.set(K, coletar());
  $('#salvo').textContent = `Rascunho salvo neste aparelho ✓ ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
}
f.addEventListener('change', (e) => {
  const n = e.target.name;
  if (n === 'foto_nenhuma' && e.target.checked) for (const k of ['foto_fachada', 'foto_equipe', 'foto_trabalhos', 'foto_estrutura']) f.elements[k].checked = false;
  else if (/^foto_/.test(n) && e.target.checked) f.elements.foto_nenhuma.checked = false;
  if (n === 'c_tipo') ajustarTipo(true);
  if (n === 'modo') $('#bloco-ass').hidden = f.elements.modo.value === 'papel';
  if (e.target.getAttribute('aria-invalid')) marcarErro(e.target, '');
  salvar();
});
f.addEventListener('input', (e) => {
  // pessoa física: o nome do contratante acompanha o do responsável enquanto for igual a ele (ou estiver vazio)
  if (e.target.name === 'resp_nome' && termos && f.elements.c_tipo.value === 'pf') {
    const cn = f.elements.c_nome;
    if (!cn.value || cn.value === respAnterior) { cn.value = e.target.value; if (cn.getAttribute('aria-invalid')) marcarErro(cn, ''); }
  }
  if (e.target.name === 'resp_nome') respAnterior = e.target.value;
  clearTimeout(tSalvar); tSalvar = setTimeout(salvar, 800);
  if (e.target.getAttribute('aria-invalid')) marcarErro(e.target, validarCampoBasico(e.target));
});

function ajustarTipo(trocou = false) {
  const pj = f.elements.c_tipo.value === 'pj';
  // só quando a pessoa troca o tipo agora (não ao restaurar um rascunho, em que a razão social pode ser igual ao nome)
  if (trocou && pj && f.elements.c_nome.value && f.elements.c_nome.value === f.elements.resp_nome.value) f.elements.c_nome.value = '';
  if (trocou && !pj && !f.elements.c_nome.value) f.elements.c_nome.value = f.elements.resp_nome.value;
  $('[data-so-pj]').hidden = !pj;
  $('#l-c_nome').firstChild.textContent = pj ? 'Razão social ' : 'Nome completo ';
  $('#l-c_doc').firstChild.textContent = pj ? 'CNPJ ' : 'CPF ';
  f.elements.c_doc.placeholder = pj ? '00.000.000/0000-00' : '000.000.000-00';
}

// ---------- validação ----------
function validarPasso(n) {
  const sec = passos[n - 1];
  let primeiro = null;
  const marcar = (el, msg) => { marcarErro(el, msg); if (msg && !primeiro) primeiro = el; };
  for (const el of $$('input:not([type=radio]):not([type=checkbox]), textarea', sec)) {
    if (el.name === 'site_url' || el.closest('[hidden]')) continue;
    marcar(el, validarCampoBasico(el));
  }
  if (termos && sec.dataset.nome === 'Seus dados') {
    const erros = validarCliente(limpaCliente(coletar()));
    for (const k of ['c_nome', 'c_doc', 'c_rep_nome', 'c_rep_cpf', 'c_end', 'c_cidade', 'c_whats']) if (!f.elements[k].closest('[hidden]')) marcar(f.elements[k], erros[k] || '');
  }
  if (n === TOTAL) {
    if (termos && f.elements.modo.value === 'eletronica') {
      if (!pad?.temAssinatura()) { aviso($('#envio-aviso'), 'erro', '<p>Faça a sua assinatura no quadro, ou escolha assinar no papel.</p>'); $('#envio-aviso').dataset.sobre = 'assinatura'; primeiro ||= $('#pad canvas'); }
      if (!$('#aceite').checked) marcar($('#aceite'), 'Marque que leu e concorda com o contrato.');
      else marcarErro($('#aceite'), '');
    }
    if (!$('#lgpd').checked) marcar($('#lgpd'), 'Marque para poder enviar.'); else marcarErro($('#lgpd'), '');
  }
  if (primeiro) { primeiro.focus({ preventScroll: true }); primeiro.scrollIntoView({ block: 'center', behavior: 'smooth' }); return false; }
  $('#envio-aviso').hidden = true;
  return true;
}

// ---------- contrato ----------
const nomePacote = () => CONFIG.pacotes[termos.pacote];
function mostrarPacote() {
  const p = nomePacote(), v = valorDoPacote(termos), ent = Math.round(v * termos.entrada) / 100;
  const lanc = v !== p.valor ? `<p class="peq">Condição de lançamento para os ${CONFIG.lancamento.vagas} primeiros clientes (tabela: R$ ${moeda(p.valor).replace(/,00$/, '')}). Não inclui o WhatsApp Business configurado.</p>` : '';
  $('#pacote').innerHTML = `<p class="etiqueta">Seu pacote</p><h3>${p.nome} <a class="troca-pacote" href="/briefing${location.search}#escolha">trocar</a></h3><p class="preco">R$ ${moeda(v).replace(/,00$/, '')}</p>${lanc}
    <p class="peq suave">${termos.pagamento === 'vista' ? 'À vista, por Pix, na assinatura.' : `Entrada de R$ ${moeda(ent)} na assinatura e R$ ${moeda(v - ent)} antes da publicação, por Pix.`}
    Entrega em até ${termos.prazo} dias úteis.${termos.mensal ? ` Assistência mensal de R$ ${moeda(CONFIG.mensalidadePadrao)}.` : ''}</p>`;
}
async function montarContrato() {
  const cli = limpaCliente(coletar());
  const modelo = gerarContratoMd(cli, termos, { docContratada });
  hashModelo = await sha256Hex(modelo);
  const visivel = modelo.replace('{{NUMERO}}', 'gerado no envio').replace('{{DATA}}', dataPorExtenso());
  $('#contrato').innerHTML = mdParaHtml(visivel);
  $('#contrato').scrollTop = 0;
  if (!pad) {
    pad = criarAssinatura($('#pad'));
    $('#pad').addEventListener('mudou', () => {
      const av = $('#envio-aviso');
      if (pad.temAssinatura() && av.dataset.sobre === 'assinatura') { av.hidden = true; delete av.dataset.sobre; }
    });
  }
}

// ---------- navegação ----------
function irPara(n, foco = true) {
  atual = Math.min(Math.max(1, n), TOTAL);
  passos.forEach((s, i) => { s.hidden = i !== atual - 1; });
  const sec = passos[atual - 1];
  $('#p-num').textContent = atual; $('#p-tot').textContent = TOTAL; $('#p-nome').textContent = sec.dataset.nome;
  $('#p-barra').style.width = `${(atual / TOTAL) * 100}%`;
  $('[role=progressbar]').setAttribute('aria-valuenow', atual); $('[role=progressbar]').setAttribute('aria-valuemax', TOTAL);
  $('#voltar').hidden = atual === 1;
  $('#avancar').hidden = atual === TOTAL;
  $('#enviar').hidden = atual !== TOTAL;
  $('#enviar').textContent = termos ? (f.elements.modo?.value === 'papel' ? 'Enviar' : 'Assinar e enviar') : 'Enviar briefing';
  $('#consentimento').hidden = atual !== TOTAL;
  $('#intro').hidden = atual !== 1;
  if (sec.dataset.nome === 'Seus dados') {
    if (!f.elements.c_nome.value && f.elements.c_tipo.value === 'pf') f.elements.c_nome.value = f.elements.resp_nome.value;
    if (!f.elements.c_whats.value) f.elements.c_whats.value = mascaraTelefone(f.elements.whats.value);
    if (!termos) $('#resumo').innerHTML = mdParaHtml(gerarBriefingMd(limpaBriefing(coletar())).split('## Instruções para o Claude Code')[0]);
  }
  if (sec.dataset.nome === 'Contrato') { mostrarPacote(); montarContrato(); }
  LS.set(K_PASSO, atual);
  if (foco) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const h = $('h2', sec); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  }
}
$('#avancar').addEventListener('click', () => { if (validarPasso(atual)) { salvar(); irPara(atual + 1); } });
$('#voltar').addEventListener('click', () => irPara(atual - 1));
f.addEventListener('change', (e) => { if (e.target.name === 'modo') irPara(atual, false); });
f.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !['checkbox', 'radio'].includes(e.target.type) && atual < TOTAL) { e.preventDefault(); $('#avancar').click(); }
});

// ---------- envio ----------
f.addEventListener('submit', async (e) => {
  e.preventDefault();
  for (let i = 1; i <= TOTAL; i++) if (!validarPasso(i)) { if (i !== atual) { irPara(i, false); validarPasso(i); } return; }
  const btn = $('#enviar'), rot = btn.textContent;
  btn.disabled = true; btn.textContent = 'Enviando…';
  const dados = limpaBriefing(coletar());
  // a mesma chave em todas as tentativas: se a resposta se perdeu no caminho, o servidor devolve o envio já feito
  let chave = LS.get(K_CHAVE);
  if (!chave) { chave = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`; LS.set(K_CHAVE, chave); }
  const corpo = { dados, chave, site_url: f.elements.site_url.value, tempo_ms: Date.now() - LS.get(K_INICIO, Date.now()) };
  if (termos) {
    Object.assign(corpo, { termos: location.search, cliente: limpaCliente(coletar()), modo: f.elements.modo.value, hash: hashModelo });
    if (corpo.modo === 'eletronica') Object.assign(corpo, { imagem: pad.imagem(), metodo: pad.metodo, aceite: true });
  }
  const r = await api('/api/briefing/enviar', { metodo: 'POST', corpo });
  btn.disabled = false; btn.textContent = rot;
  if (r.ok) {
    const env = { protocolo: r.protocolo, md: r.md, empresa: dados.empresa, contrato: r.contrato, em: new Date().toISOString(), servidor: true, mudouDepois: !!r.mudou_depois };
    finalizado = true; clearTimeout(tSalvar);
    LS.set(K_ENVIADO, env); LS.del(K); LS.del(K_PASSO); LS.del(K_INICIO); LS.del(K_CHAVE);
    return mostrarPronto(env);
  }
  if (r.status === 422 && r.erros) {
    const i = passos.findIndex((s) => s.dataset.nome === 'Seus dados') + 1;
    irPara(i, false);
    for (const [k, msg] of Object.entries(r.erros)) marcarErro(f.elements[k], msg);
    return;
  }
  if (r.status === 0) {
    // sem internet: nada se perde (nem a assinatura); a pessoa tenta de novo ou manda o briefing pelo WhatsApp
    const md = gerarBriefingMd(dados, { data: dataHoraBR() });
    const zap = linkWhatsApp(WHATS_STUDIO, textoWhats({ md, empresa: dados.empresa, servidor: false }));
    delete $('#envio-aviso').dataset.sobre;
    aviso($('#envio-aviso'), 'erro', `<p><b>Sem conexão.</b> Suas respostas${termos ? ' e a assinatura' : ''} continuam aqui. Confira a internet e toque em "${rot}" de novo.</p><p>Se não der, <a href="${zap}" target="_blank" rel="noopener">mande o briefing pelo WhatsApp</a>${termos ? ' e a gente envia o contrato em seguida' : ''}.</p>`);
    $('#envio-aviso').scrollIntoView({ block: 'center', behavior: 'smooth' });
    return;
  }
  if (r.status >= 500) {
    const env = { md: gerarBriefingMd(dados, { data: dataHoraBR() }), empresa: dados.empresa, contrato: null, servidor: false };
    finalizado = true; clearTimeout(tSalvar);
    LS.set(K_ENVIADO, env); LS.del(K); LS.del(K_PASSO);
    return mostrarPronto(env);
  }
  aviso($('#envio-aviso'), 'erro', `<p>${r.erro || 'Não deu para enviar. Tente de novo.'}</p>`);
});

function textoWhats(env) {
  const cab = `Olá, Henrique! Preenchi o briefing do site de ${env.empresa || 'minha empresa'}${env.protocolo ? ` (protocolo ${env.protocolo})` : ''}.`;
  const corpo = env.md.split('## Instruções para o Claude Code')[0].trim();
  if (env.servidor) return `${cab} Já chegou pelo site.`;
  return cab.length + corpo.length + 2 <= LIMITE_WHATS ? `${cab}\n\n${corpo}` : `${cab}\n\n${corpo.slice(0, LIMITE_WHATS - cab.length - 60)}\n\n(continua no arquivo que vou enviar)`;
}

function mostrarPronto(env) {
  f.hidden = true; $('#progresso').hidden = true; $('#intro').hidden = true;
  const s = $('#pronto'); s.hidden = false;
  if (env.servidor) {
    $('#pronto-txt').innerHTML = `Protocolo <span class="dado">${env.protocolo}</span>. O Henrique vai ler e falar com você pelo WhatsApp.`;
    if (env.mudouDepois) aviso($('#pronto-aviso'), 'atencao', '<p>O seu primeiro envio já tinha chegado. O que você mudou depois dele não entrou: conte a mudança pelo WhatsApp.</p>');
  }
  else {
    $('#pronto-txt').textContent = 'Seu briefing está pronto, mas a internet falhou no envio.';
    aviso($('#pronto-aviso'), 'atencao', '<p><b>Falta um passo:</b> toque em "Enviar pelo WhatsApp" para o briefing chegar até nós. O contrato a gente manda em seguida.</p>');
  }
  const c = env.contrato;
  if (c) {
    const q = `id=${encodeURIComponent(c.id)}&t=${encodeURIComponent(c.token)}`;
    $('#pronto-contrato').hidden = false;
    if (c.modo === 'papel') {
      $('#pc-tit').textContent = 'Contrato para assinar no papel';
      $('#pc-txt').textContent = `Contrato nº ${c.numero}. Imprima as duas vias, assine as duas e mande a foto pelo WhatsApp. Uma via fica com você; a outra, com a Syntropic.`;
      $('#pc-pdf').textContent = 'Imprimir as duas vias'; $('#pc-pdf').href = `/briefing/via?${q}&lado=ambas&papel=1&imprimir=1`;
      $('#pc-zap').textContent = 'Mandar a foto pelo WhatsApp'; $('#pc-zap').href = linkWhatsApp(WHATS_STUDIO, `Olá, Henrique! Segue a foto do contrato nº ${c.numero} assinado.`);
    } else {
      $('#pc-txt').textContent = `Contrato nº ${c.numero}, assinado por você em ${dataHoraBR(c.assinaturas.contratante.em)}. A Syntropic confere, assina a via dela e envia para você pelo WhatsApp.`;
      $('#pc-pdf').href = `/briefing/via?${q}&lado=cliente&imprimir=1`;
      const meu = soDigitos(c.contratante.whats).replace(/^55/, '');
      $('#pc-zap').href = linkWhatsApp(meu ? `55${meu}` : '', `Minha via do contrato nº ${c.numero} com a Syntropic Studio:\n${location.origin}/briefing/via?${q}&lado=cliente`);
    }
  }
  $('#b-zap').href = linkWhatsApp(WHATS_STUDIO, textoWhats(env));
  const nome = `briefing-${(env.empresa || 'site').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.md`;
  $('#b-baixar').onclick = () => baixar(nome, env.md);
  s.focus(); window.scrollTo({ top: 0 });
}
$('#b-novo').addEventListener('click', () => {
  if (!confirm('Começar um briefing novo? O anterior já foi enviado.')) return;
  LS.del(K_ENVIADO); LS.del(K_CHAVE); location.reload();
});

// ---------- início ----------
restaurar();
respAnterior = f.elements.resp_nome.value;
ligarMascaras(f);
ajustarTipo();
$('#bloco-ass').hidden = f.elements.modo.value === 'papel';
if (!LS.get(K_INICIO)) LS.set(K_INICIO, Date.now());
if (termos) api('/api/briefing/config').then((r) => { if (r.ok) docContratada = r.docContratada; if (passos[atual - 1].dataset.nome === 'Contrato') montarContrato(); });
const enviado = LS.get(K_ENVIADO);
if (enviado && enviado.md && !LS.get(K)) mostrarPronto(enviado);
else irPara(Number(LS.get(K_PASSO, 1)) || 1, false);

}
