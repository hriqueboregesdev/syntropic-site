import { CONFIG, valorDoPlano, gerarBriefingMd, limpaBriefing, mdParaHtml, linkWhatsApp, dataHoraBR, dataPorExtenso, moeda,
  termosDoLink, termosParaLink, normalizaServicos, contaCatalogo, limpaCliente, validarCliente, gerarContratoMd, sha256Hex,
  soDigitos, mascaraTelefone, temCondicaoEspecial } from './core.js';
import { $, $$, api, LS, baixar, aviso, ligarMascaras, marcarErro, validarCampoBasico, criarAssinatura } from './ui.js';

/**
 * Briefing em passos (refeito em 19/11/2026). O primeiro passo é o plano: o cliente marca os serviços, e só aparecem os
 * passos dos serviços escolhidos (site, Google, WhatsApp). Com plano marcado, o último passo é o contrato, gerado com os
 * mesmos valores do site (src/lib/briefing/core.js). "Ainda não decidi" envia só o briefing.
 * Rascunho salvo neste aparelho; a mesma chave de envio evita duplicar quando a resposta se perde no caminho.
 */
export function iniciarFormulario() {
const WHATS_STUDIO = '5535984038390'; // WhatsApp da Syntropic
const K = 'briefing_syntropic', K_PASSO = 'briefing_syntropic_passo', K_ENVIADO = 'briefing_syntropic_enviado', K_INICIO = 'briefing_syntropic_inicio', K_CHAVE = 'briefing_syntropic_chave';
const LIMITE_WHATS = 3500;
const SEPARADOR = '## Instruções para a equipe';
const reais = (n) => `R$\u00a0${moeda(n).replace(/,00$/, '')}`;

const f = $('#f');
if (!f || f.dataset.iniciado) return; f.dataset.iniciado = '1';
const doLink = new URLSearchParams(location.search);
// Condições especiais (lançamento, prazo, entrada, assistente) só valem no plano para o qual o link foi assinado.
const ESPECIAIS = ['lancamento', 'prazo', 'entrada', 'ia', 'sig'];
const condLink = () => { const t = termosDoLink(doLink); return temCondicaoEspecial(t) ? t : null; };
const mesmoPlano = (servicos) => !!condLink() && condLink().servicos.join(',') === servicos.join(',');
const tiraEspeciais = (p) => { for (const k of ESPECIAIS) p.delete(k); };
let docContratada = CONFIG.contratada.tipo === 'pj' ? '[CNPJ DA CONTRATADA]' : '[CPF DA CONTRATADA]';
let pad = null, hashModelo = '';
let passos = [], TOTAL = 0, atual = 1, empilhados = 0;

// ---------- plano e termos ----------
const planoMarcado = () => normalizaServicos($$('input[name="plano"]', f).filter((c) => c.checked).map((c) => c.value));
const semContrato = () => !!f.elements.sem_contrato?.checked;
/** Termos do contrato a partir do que está marcado agora (prazo, entrada, lançamento e assistente vêm só do link). */
function termosAtuais() {
  const servicos = planoMarcado();
  if (!servicos.length || semContrato()) return null;
  const p = new URLSearchParams(doLink);
  p.delete('pacote');
  p.set('servicos', servicos.join(','));
  p.set('pagamento', f.elements.pagamento.value);
  if (!mesmoPlano(servicos)) tiraEspeciais(p);
  if (f.elements.mensal.checked && servicos.includes('site')) p.set('mensal', '1'); else p.delete('mensal');
  return termosDoLink(p);
}

function mostrarPlano() {
  for (const el of $$('[data-preco]', f)) {
    const id = el.dataset.preco;
    el.textContent = id === 'mensal' ? `${reais(CONFIG.mensalidadePadrao)}/mês` : reais(CONFIG.servicos[id].valor);
  }
  const servicos = planoMarcado();
  const temSite = servicos.includes('site');
  f.elements.mensal.disabled = !temSite;
  if (!temSite) f.elements.mensal.checked = false;
  $('#mensal-txt').textContent = temSite
    ? 'Hospedagem, renovações, atualizações e suporte da equipe. Cancela quando quiser; o site continua seu.'
    : 'A assistência acompanha o site. Marque o site para incluí-la.';
  const sem = semContrato();
  $('#bloco-pagamento').hidden = !servicos.length || sem;
  const tot = $('#plano-total');
  if (!servicos.length) { tot.innerHTML = sem ? '<p>Você vai responder só o briefing. O contrato vem depois da conversa.</p>' : '<p>Marque pelo menos um serviço, ou "Ainda não decidi".</p>'; return; }
  const cond = mesmoPlano(servicos) ? condLink() : null;
  const v = valorDoPlano({ servicos, lancamento: !!cond?.lancamento });
  const pac = v.lancamento ? `Condição de lançamento (tabela: ${reais(v.tabela)})` : v.pacote ? `Pacote ${v.pacote.nome}: você economiza ${reais(v.economia)}` : '';
  tot.innerHTML = `<div class="plano-linha"><span>Total</span><strong>${reais(v.total)}</strong></div>${pac ? `<p class="plano-pac">${pac}</p>` : ''}<p class="peq">Pagamento único${f.elements.mensal.checked ? `, mais ${reais(CONFIG.mensalidadePadrao)} por mês de assistência` : ''}.${sem ? ' Como você marcou "Ainda não decidi", o contrato vem depois da conversa.' : ''}</p>`;
  const metade = Math.round(v.total * (cond?.entrada || 50)) / 100;
  $('#pg-entrada').textContent = `${reais(metade)} na assinatura e ${reais(v.total - metade)} ${quandoSaldo(servicos)}.`;
}

/** Mesmo texto do contrato: o saldo vence antes da publicação do site (ou da entrega final, sem site). */
const quandoSaldo = (servicos) => (servicos.includes('site') ? 'antes da publicação do site' : 'antes da entrega final');

// ---------- passos ativos ----------
function montarPassos() {
  const termos = termosAtuais();
  const servicos = planoMarcado();
  for (const el of $$('[data-so-contrato]')) if (!el.hasAttribute('data-passo')) el.hidden = !termos;
  for (const el of $$('[data-sem-contrato]')) el.hidden = !!termos;
  passos = $$('[data-passo]', f).filter((s) => {
    if (s.hasAttribute('data-so-contrato') && !termos) return false;
    const sv = s.dataset.servico;
    return !sv || servicos.includes(sv);
  });
  TOTAL = passos.length;
  $('#intro-tempo').textContent = termos
    ? 'Uns 15 minutos pelo celular, já com o contrato. Fica salvo enquanto você preenche. Fotos e logo você manda depois, pelo WhatsApp.'
    : 'Uns 10 minutos pelo celular. Fica salvo enquanto você preenche. Fotos e logo você manda depois, pelo WhatsApp.';
}

// ---------- coleta e rascunho ----------
function coletar() {
  const d = { plano: planoMarcado() };
  for (const el of f.elements) {
    if (!el.name || el.name === 'site_url' || el.name === 'plano') continue;
    if (el.type === 'radio') { if (el.checked) d[el.name] = el.value; }
    else if (el.type === 'checkbox') d[el.name] = el.checked;
    else d[el.name] = el.value;
  }
  return d;
}
function restaurar() {
  const d = LS.get(K, null);
  if (!d) {
    // sem rascunho: o plano vem do link (servicos=... ou pacote=...), da página de preços
    const t = termosDoLink(doLink);
    if (t) {
      for (const c of $$('input[name="plano"]', f)) c.checked = t.servicos.includes(c.value);
      if (t.pagamento) for (const r of f.elements.pagamento) r.checked = r.value === t.pagamento;
      f.elements.mensal.checked = t.mensal;
    }
    return;
  }
  for (const [k, v] of Object.entries(d)) {
    if (k === 'plano') { for (const c of $$('input[name="plano"]', f)) c.checked = Array.isArray(v) && v.includes(c.value); continue; }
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
  if (n === 'plano' && e.target.checked) f.elements.sem_contrato.checked = false;
  if (['plano', 'sem_contrato', 'mensal', 'pagamento'].includes(n)) { mostrarPlano(); montarPassos(); irPara(atual, false); }
  if (n === 'c_tipo') ajustarTipo(true);
  if (n === 'modo') { $('#bloco-ass').hidden = f.elements.modo.value === 'papel'; irPara(atual, false); }
  if (e.target.getAttribute('aria-invalid')) marcarErro(e.target, '');
  salvar();
});
f.addEventListener('input', (e) => {
  // pessoa física: o nome do contratante acompanha o do responsável enquanto for igual a ele (ou estiver vazio)
  if (e.target.name === 'resp_nome' && termosAtuais() && f.elements.c_tipo.value === 'pf') {
    const cn = f.elements.c_nome;
    if (!cn.value || cn.value === respAnterior) { cn.value = e.target.value; if (cn.getAttribute('aria-invalid')) marcarErro(cn, ''); }
  }
  if (e.target.name === 'resp_nome') respAnterior = e.target.value;
  if (e.target.name === 'w_catalogo') contarCatalogo();
  clearTimeout(tSalvar); tSalvar = setTimeout(salvar, 800);
  if (e.target.getAttribute('aria-invalid')) marcarErro(e.target, validarCampoBasico(e.target));
});
function contarCatalogo() {
  const n = contaCatalogo(f.elements.w_catalogo.value);
  $('#w-contador').textContent = n ? `${n} ${n === 1 ? 'item' : 'itens'}${n > 30 ? ': passou dos 30 do plano. A gente combina o restante com você.' : ''}` : '';
  $('#w-contador').classList.toggle('alerta', n > 30);
}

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
  const termos = termosAtuais();
  let primeiro = null;
  const marcar = (el, msg) => { marcarErro(el, msg); if (msg && !primeiro) primeiro = el; };
  if (sec.dataset.nome === 'Seu plano' && !planoMarcado().length && !semContrato()) {
    aviso($('#envio-aviso'), 'erro', '<p>Marque pelo menos um serviço, ou "Ainda não decidi".</p>');
    $('#envio-aviso').dataset.sobre = 'plano';
    primeiro = $('input[name="plano"]', f);
  }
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
function mostrarPacote(termos) {
  const v = valorDoPlano(termos), ent = Math.round(v.total * termos.entrada) / 100;
  const nomes = v.servicos.map((id) => CONFIG.servicos[id].nome).join(', ');
  const titulo = v.pacote ? `Pacote ${v.pacote.nome}` : nomes;
  const lanc = v.lancamento ? `<p class="peq">Condição de lançamento para os ${CONFIG.lancamento.vagas} primeiros clientes (tabela: ${reais(v.tabela)}).</p>` : '';
  $('#pacote').innerHTML = `<p class="etiqueta">Seu plano</p><h3>${titulo} <button type="button" class="troca-pacote" id="troca-plano">trocar</button></h3>${v.pacote ? `<p class="peq suave">${nomes}</p>` : ''}<p class="preco">${reais(v.total)}</p>${lanc}
    <p class="peq suave">${termos.pagamento === 'vista' ? 'À vista, por Pix, na assinatura.' : `Entrada de R$\u00a0${moeda(ent)} na assinatura e R$\u00a0${moeda(v.total - ent)} ${quandoSaldo(v.servicos)}, por Pix.`}
    Entrega em até ${termos.prazo} dias úteis depois do pagamento e do envio dos materiais.${termos.mensal ? ` Assistência mensal de R$\u00a0${moeda(CONFIG.mensalidadePadrao)}.` : ''}</p>`;
  $('#troca-plano').onclick = () => irPara(1);
}
async function montarContrato() {
  const termos = termosAtuais();
  if (!termos) return;
  mostrarPacote(termos);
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
  const termos = termosAtuais();
  for (const s of $$('[data-passo]', f)) s.hidden = true;
  const sec = passos[atual - 1];
  sec.hidden = false;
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
    if (termos && !f.elements.c_nome.value && f.elements.c_tipo.value === 'pf') f.elements.c_nome.value = f.elements.resp_nome.value;
    if (termos && !f.elements.c_whats.value) f.elements.c_whats.value = mascaraTelefone(f.elements.whats.value);
    if (!termos) $('#resumo').innerHTML = mdParaHtml(gerarBriefingMd(limpaBriefing(coletar())).split(SEPARADOR)[0]);
  }
  if (sec.dataset.nome === 'Contrato') montarContrato();
  LS.set(K_PASSO, atual);
  // cada passo entra no histórico: o "voltar" do celular volta um passo, em vez de sair do formulário
  if (foco && history.state?.passo !== atual) { history.pushState({ passo: atual }, ''); empilhados++; }
  else history.replaceState({ passo: atual }, '');
  if (foco) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const h = $('h2', sec); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  }
}
$('#avancar').addEventListener('click', () => { if (validarPasso(atual)) { salvar(); irPara(atual + 1); } });
// "Voltar" da tela e "voltar" do celular fazem a mesma coisa: só usa o histórico para os passos que este formulário empilhou
$('#voltar').addEventListener('click', () => {
  if (empilhados > 0) history.back();
  else { irPara(atual - 1, false); window.scrollTo({ top: 0, behavior: 'smooth' }); }
});
window.addEventListener('popstate', (e) => {
  if (f.hidden || !e.state?.passo) return;
  if (empilhados > 0) empilhados--;
  irPara(e.state.passo, false);
  window.scrollTo({ top: 0 });
  const h = $('h2', passos[atual - 1]); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
});
f.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !['checkbox', 'radio'].includes(e.target.type) && atual < TOTAL) { e.preventDefault(); $('#avancar').click(); }
});

// ---------- envio ----------
f.addEventListener('submit', async (e) => {
  e.preventDefault();
  for (let i = 1; i <= TOTAL; i++) if (!validarPasso(i)) { if (i !== atual) { irPara(i, false); validarPasso(i); } return; }
  const termos = termosAtuais();
  const btn = $('#enviar'), rot = btn.textContent;
  btn.disabled = true; btn.textContent = 'Enviando…';
  const dados = limpaBriefing(coletar());
  // a mesma chave em todas as tentativas: se a resposta se perdeu no caminho, o servidor devolve o envio já feito
  let chave = LS.get(K_CHAVE);
  if (!chave) { chave = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`; LS.set(K_CHAVE, chave); }
  const corpo = { dados, chave, site_url: f.elements.site_url.value, tempo_ms: Date.now() - LS.get(K_INICIO, Date.now()) };
  if (termos) {
    Object.assign(corpo, { termos: termosParaLink(termos), cliente: limpaCliente(coletar()), modo: f.elements.modo.value, hash: hashModelo });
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
  const cab = `Olá! Preenchi o briefing de ${env.empresa || 'minha empresa'}${env.protocolo ? ` (protocolo ${env.protocolo})` : ''}.`;
  const corpo = env.md.split(SEPARADOR)[0].trim();
  if (env.servidor) return `${cab} Já chegou pelo site.`;
  return cab.length + corpo.length + 2 <= LIMITE_WHATS ? `${cab}\n\n${corpo}` : `${cab}\n\n${corpo.slice(0, LIMITE_WHATS - cab.length - 60)}\n\n(continua no arquivo que vou enviar)`;
}

function mostrarPronto(env) {
  f.hidden = true; $('#progresso').hidden = true; $('#intro').hidden = true;
  const s = $('#pronto'); s.hidden = false;
  if (!env.servidor) {
    // o envio não chegou: a tela não pode dizer "recebemos"; o passo que falta vem primeiro
    $('#pronto-etiqueta').textContent = 'Falta um passo';
    $('#t-pronto').textContent = 'Quase lá!';
    $('#copia-tit').textContent = 'Envie o seu briefing';
    $('#copia-txt').textContent = 'Toque em "Enviar pelo WhatsApp": a conversa abre com o briefing pronto. Se preferir, baixe uma cópia.';
    $('#b-zap').classList.remove('contorno');
    $('#b-zap').parentElement.prepend($('#b-zap'));
  }
  if (env.servidor) {
    $('#pronto-txt').innerHTML = `Protocolo <span class="dado">${env.protocolo}</span>. A equipe vai ler e falar com você pelo WhatsApp.`;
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
      $('#pc-zap').textContent = 'Mandar a foto pelo WhatsApp'; $('#pc-zap').href = linkWhatsApp(WHATS_STUDIO, `Olá! Segue a foto do contrato nº ${c.numero} assinado.`);
    } else {
      $('#pc-txt').textContent = `Contrato nº ${c.numero}, assinado por você em ${dataHoraBR(c.assinaturas.contratante.em)}. A Syntropic confere, assina a via dela e envia para você pelo WhatsApp.`;
      $('#pc-pdf').href = `/briefing/via?${q}&lado=cliente&imprimir=1`;
      const meu = soDigitos(c.contratante.whats).replace(/^55/, '');
      $('#pc-zap').href = linkWhatsApp(meu ? `55${meu}` : '', `Minha via do contrato nº ${c.numero} com a Syntropic Studio:\n${location.origin}/briefing/via?${q}&lado=cliente`);
    }
  }
  $('#b-zap').href = linkWhatsApp(WHATS_STUDIO, textoWhats(env));
  const nome = `briefing-${(env.empresa || 'empresa').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.md`;
  // a cópia do cliente leva só as respostas dele; as instruções internas da equipe ficam de fora
  $('#b-baixar').onclick = () => baixar(nome, `${env.md.split(SEPARADOR)[0].trim()}\n`);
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
contarCatalogo();
$('#bloco-ass').hidden = f.elements.modo.value === 'papel';
mostrarPlano();
montarPassos();
if (!LS.get(K_INICIO)) LS.set(K_INICIO, Date.now());
// link com condição especial: o servidor confere a assinatura; se não valer, a página volta aos valores de tabela
if (condLink()) {
  api(`/api/briefing/condicao?${doLink.toString()}`).then((r) => {
    if (r.ok && r.valida) return;
    tiraEspeciais(doLink);
    history.replaceState(null, '', `${location.pathname}?${doLink.toString()}`);
    mostrarPlano(); montarPassos(); irPara(atual, false);
    aviso($('#envio-aviso'), 'atencao', '<p>As condições especiais deste link não puderam ser confirmadas, então valem os preços de tabela. Se você recebeu o link da Syntropic, peça um novo pelo WhatsApp.</p>');
  });
}
api('/api/briefing/config').then((r) => { if (r.ok) docContratada = r.docContratada; if (passos[atual - 1]?.dataset.nome === 'Contrato') montarContrato(); });
const enviado = LS.get(K_ENVIADO);
if (enviado && enviado.md && !LS.get(K)) mostrarPronto(enviado);
else irPara(Number(LS.get(K_PASSO, 1)) || 1, false);

}
