// Briefing e contrato: API em /api/briefing/* (páginas em src/app/briefing). Dados no KV "DOCS".
// Chamado pelo worker/index.js do site.
import { EmailMessage } from 'cloudflare:email';
import {
  limpaBriefing, gerarBriefingMd, termosDoLink, limpaCliente, validarCliente, gerarContratoMd,
  numeroContrato, sha256Hex, soDigitos, dataHoraBR, dataPorExtenso, telefoneValido, mascaraDoc, mascaraParcial,
  temCondicaoEspecial, assinarCondicao, CONFIG,
} from '../src/lib/briefing/core.js';

const JSON_H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: JSON_H });
const erro = (msg, status = 400, extra = {}) => json({ ok: false, erro: msg, ...extra }, status);
const ip = (req) => req.headers.get('cf-connecting-ip') || '0.0.0.0';
const agora = () => new Date().toISOString();
const rid = (n = 12) => { const b = crypto.getRandomValues(new Uint8Array(n)); return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const LIMITE = 900 * 1024;
class HttpErro extends Error { constructor(m, s = 400) { super(m); this.status = s; } }

async function lerJson(req) {
  const txt = await req.text();
  if (txt.length > LIMITE) throw new HttpErro('Envio grande demais. Tente com uma foto menor da assinatura.', 413);
  try { return JSON.parse(txt || '{}'); } catch { throw new HttpErro('Dados inválidos.'); }
}
async function limitar(env, chave, max, seg) {
  const k = `rl:${chave}`, atual = Number(await env.DOCS.get(k)) || 0;
  if (atual >= max) return false;
  await env.DOCS.put(k, String(atual + 1), { expirationTtl: Math.max(60, seg) });
  return true;
}
const iguais = (a, b) => { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };
const slug = (s) => String(s || 'cliente').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'cliente';
// O documento completo só entra na via final (aberta com o token do contrato). Na prévia pública vai mascarado.
const docContratada = (env) => (env.DOC_CONTRATADA ? mascaraDoc(env.DOC_CONTRATADA) : '[CPF DA CONTRATADA]');
const docContratadaPublico = (env) => (env.DOC_CONTRATADA ? mascaraParcial(env.DOC_CONTRATADA) : '[CPF DA CONTRATADA]');
/** A assinatura do link confere? Sem LINK_SECRET, nenhuma condição especial vale. */
async function condicaoValida(env, termos) {
  if (!temCondicaoEspecial(termos)) return true;
  if (!env.LINK_SECRET || !termos.sig) return false;
  return iguais(termos.sig, await assinarCondicao(termos, env.LINK_SECRET));
}
const base = (req, env) => (env.SITE_URL || new URL(req.url).origin).replace(/\/$/, '');

// ---------- entrega para o Henrique ----------
function b64(s) { const b = new TextEncoder().encode(s); let bin = ''; for (const x of b) bin += String.fromCharCode(x); return btoa(bin).replace(/.{76}/g, '$&\r\n'); }
async function enviarEmail(env, assunto, texto, anexos = []) {
  const f = `----syn${rid(8)}`;
  const p = [
    `From: Syntropic Studio <${env.EMAIL_FROM}>`, `To: ${env.EMAIL_TO}`,
    `Subject: =?UTF-8?B?${b64(assunto).replace(/\r\n/g, '')}?=`,
    `Message-ID: <${rid(10)}@${env.EMAIL_FROM.split('@')[1]}>`, `Date: ${new Date().toUTCString()}`,
    'MIME-Version: 1.0', `Content-Type: multipart/mixed; boundary="${f}"`, '',
    `--${f}`, 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', b64(texto),
  ];
  for (const a of anexos) p.push(`--${f}`, `Content-Type: text/markdown; charset=UTF-8; name="${a.nome}"`, `Content-Disposition: attachment; filename="${a.nome}"`, 'Content-Transfer-Encoding: base64', '', b64(a.conteudo));
  p.push(`--${f}--`, '');
  await env.EMAIL.send(new EmailMessage(env.EMAIL_FROM, env.EMAIL_TO, p.join('\r\n')));
}
async function entregar(env, ctx, { assunto, texto, whats, anexos }) {
  const tarefas = [], canais = [];
  if (env.EMAIL && env.EMAIL_FROM && env.EMAIL_TO) {
    canais.push('email');
    tarefas.push(enviarEmail(env, assunto, texto, anexos).catch((e) => console.log('e-mail falhou:', e.message)));
  }
  if (env.CALLMEBOT_APIKEY && env.WHATS_HENRIQUE) {
    canais.push('whatsapp');
    const url = `https://api.callmebot.com/whatsapp.php?phone=${soDigitos(env.WHATS_HENRIQUE)}&text=${encodeURIComponent(whats)}&apikey=${encodeURIComponent(env.CALLMEBOT_APIKEY)}`;
    tarefas.push(fetch(url).catch((e) => console.log('whatsapp falhou:', e.message)));
  }
  if (!canais.length) {
    // prévia local: sem e-mail configurado, mostra no terminal o que seria enviado
    console.log(`\n===== E-MAIL (simulado na prévia) =====\nAssunto: ${assunto}\n\n${texto}\nAnexos: ${anexos.map((a) => a.nome).join(', ')}\n======================================\n`);
  }
  if (tarefas.length) ctx.waitUntil(Promise.all(tarefas));
  return canais;
}

// ---------- contrato ----------
const statusContrato = (c) => (c.assinaturas.contratante && c.assinaturas.contratada) ? 'assinado pelas duas partes'
  : c.assinaturas.contratante ? 'assinado pelo contratante' : c.modo === 'papel' ? 'para assinar no papel' : 'aguardando assinatura';
function publico(c) {
  const a = (x) => x && ({ nome: x.nome, doc: x.doc, imagem: x.imagem, metodo: x.metodo, em: x.em, ip: x.ip, cidade: x.cidade });
  return { id: c.id, numero: c.numero, criado: c.criado, md: c.md, hash: c.hash, modo: c.modo, status: statusContrato(c),
    contratante: { nome: c.cliente.c_nome, tipo: c.cliente.c_tipo, rep: c.cliente.c_rep_nome || '', whats: c.cliente.c_whats },
    assinaturas: { contratante: a(c.assinaturas.contratante), contratada: a(c.assinaturas.contratada) } };
}
function validaImagem(img) {
  if (typeof img !== 'string' || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(img)) throw new HttpErro('Faça a assinatura no quadro (ou envie a foto) antes de enviar.');
  if (img.length > 700 * 1024) throw new HttpErro('A foto da assinatura ficou grande demais. Tente de novo mais de perto.', 413);
  return img;
}

async function enviar(req, env, ctx) {
  const corpo = await lerJson(req);
  if (corpo.site_url) return json({ ok: true, protocolo: 'OK' }); // armadilha para robôs
  if (Number(corpo.tempo_ms) > 0 && Number(corpo.tempo_ms) < 15000) return erro('Envio rápido demais. Confira as respostas e tente de novo.', 429);
  // nova tentativa do mesmo envio (a resposta anterior se perdeu): devolve o resultado guardado, sem duplicar briefing nem contrato
  const chave = typeof corpo.chave === 'string' && /^[\w-]{8,64}$/.test(corpo.chave) ? `envio-feito:${corpo.chave}` : null;
  const assinaturaEnvio = chave ? await sha256Hex(JSON.stringify([corpo.dados, corpo.cliente, corpo.termos, corpo.modo, corpo.imagem, corpo.metodo])) : '';
  if (chave) {
    const feito = await env.DOCS.get(chave, 'json');
    // outra tentativa do mesmo envio ainda está em andamento: não processa duas vezes
    if (feito?.processando) return erro('Seu envio ainda está sendo registrado. Espere alguns segundos e toque em enviar de novo.', 409);
    // se a pessoa mudou alguma resposta (ou a assinatura) entre as tentativas, avisa que vale a versão que já tinha chegado
    if (feito) return json(feito.conteudo === assinaturaEnvio ? feito.resposta : { ...feito.resposta, mudou_depois: true });
    await env.DOCS.put(chave, JSON.stringify({ processando: true }), { expirationTtl: 60 });
  }
  // qualquer saída sem sucesso libera a reserva, para a pessoa poder corrigir e enviar de novo na hora
  const liberar = () => (chave ? env.DOCS.delete(chave).catch(() => {}) : null);
  try {
    const r = await processarEnvio();
    if (!r.ok) await liberar();
    return r;
  } catch (e) { await liberar(); throw e; }

  async function processarEnvio() {
    if (!(await limitar(env, `envio:${ip(req)}`, Number(env.LIMITE_ENVIOS) || 5, 3600))) return erro('Muitos envios deste aparelho. Tente de novo em 1 hora ou fale conosco pelo WhatsApp.', 429);

    const dados = limpaBriefing(corpo.dados || {});
    if (!dados.empresa || !dados.oquee) return erro('Preencha pelo menos o nome da empresa e o que ela faz.');
    if (!telefoneValido(dados.whats)) return erro('Confira o WhatsApp (com DDD).');
    if (!dados.lgpd) return erro('É preciso concordar com o uso dos dados para enviar.');

    const criado = agora(), ano = new Date().getFullYear();
    const id = rid(9), protocolo = `B${ano}-${[...crypto.getRandomValues(new Uint8Array(6))].map((b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('')}`;
    const termos = typeof corpo.termos === 'string' ? termosDoLink(new URLSearchParams(corpo.termos)) : null;
    let contrato = null;

    if (termos && !(await condicaoValida(env, termos))) {
      return erro('Este link de condição especial não é válido ou foi alterado. Peça um link novo pelo WhatsApp.', 403);
    }
    if (termos) {
      const cliente = limpaCliente(corpo.cliente || {});
      const erros = validarCliente(cliente);
      if (Object.keys(erros).length) return erro('Confira os dados do contrato.', 422, { erros });
      const modo = corpo.modo === 'papel' ? 'papel' : 'eletronica';
      const modelo = gerarContratoMd(cliente, termos, { docContratada: docContratadaPublico(env) });
      const hashModelo = await sha256Hex(modelo);
      if (corpo.hash !== hashModelo) return erro('O texto do contrato mudou desde que a página foi aberta. Recarregue a página e confira de novo.', 409);
      let assinatura = null;
      if (modo === 'eletronica') {
        if (corpo.aceite !== true) return erro('Marque que leu e concorda com o contrato.');
        const quem = cliente.c_tipo === 'pj' ? cliente.c_rep_nome : cliente.c_nome;
        assinatura = { nome: quem, doc: soDigitos(cliente.c_tipo === 'pj' ? cliente.c_rep_cpf : cliente.c_doc), imagem: validaImagem(corpo.imagem),
          metodo: corpo.metodo === 'foto' ? 'foto' : 'desenho', em: criado, ip: ip(req), cidade: req.cf?.city || '',
          agente: (req.headers.get('user-agent') || '').slice(0, 300), hash_modelo: hashModelo };
      }
      let seq = (Number(await env.DOCS.get(`seq:${ano}`)) || 0) + 1;
      while (await env.DOCS.get(`numero:${ano}-${seq}`)) seq++;
      await env.DOCS.put(`seq:${ano}`, String(seq));
      await env.DOCS.put(`numero:${ano}-${seq}`, '1');
      const numero = numeroContrato(ano, seq);
      const md = gerarContratoMd(cliente, termos, { numero, data: dataPorExtenso(criado), docContratada: docContratada(env) });
      contrato = { id: rid(9), token: rid(18), token_contratada: rid(18), numero, criado, cliente, termos, modo, md, hash: await sha256Hex(md), hash_modelo: hashModelo,
        briefing: id, assinaturas: { contratante: assinatura, contratada: null } };
      await env.DOCS.put(`contrato:${contrato.id}`, JSON.stringify(contrato), { metadata: { numero, cliente: cliente.c_nome, criado } });
    }

    const md = gerarBriefingMd(dados, { data: dataHoraBR(criado), protocolo, contrato: contrato?.numero });
    await env.DOCS.put(`briefing:${id}`, JSON.stringify({ id, protocolo, criado, dados, md, ip: ip(req), lgpd_em: criado, contrato: contrato?.id || null }),
      { metadata: { protocolo, empresa: dados.empresa, criado } });

    const b = base(req, env);
    const viaLink = (lado) => `${b}/briefing/via?id=${contrato.id}&t=${contrato.token}&lado=${lado}${lado === 'contratada' ? `&k=${contrato.token_contratada}` : ''}`;
    const linhasContrato = contrato ? [
      '', `CONTRATO nº ${contrato.numero} (${statusContrato(contrato)})`,
      `Contratante: ${contrato.cliente.c_nome}, ${mascaraDoc(contrato.cliente.c_doc)}`,
      contrato.modo === 'eletronica' ? `Assinado eletronicamente em ${dataHoraBR(criado)}, IP ${ip(req)}.` : 'O cliente escolheu assinar no papel.',
      `Sua via (abra para assinar pelo site; não envie este link ao cliente): ${viaLink('contratada')}`, `Via do cliente: ${viaLink('cliente')}`,
      `Duas vias para imprimir: ${viaLink('ambas')}&papel=1`,
    ] : ['', 'Sem contrato: o cliente ainda não decidiu o plano (serviços de interesse no briefing).'];
    const texto = [`Novo briefing: ${dados.empresa}`, `Protocolo ${protocolo}`, `Responsável: ${dados.resp_nome} · WhatsApp ${dados.whats}`, ...linhasContrato, '', 'O briefing (.md) está anexado.'].join('\n');
    const anexos = [{ nome: `briefing-${slug(dados.empresa)}.md`, conteudo: md }];
    if (contrato) anexos.push({ nome: `contrato-${contrato.numero.replace('/', '-')}.md`, conteudo: contrato.md });
    const canais = await entregar(env, ctx, {
      assunto: `Briefing${contrato ? ' e contrato' : ''}: ${dados.empresa}`, texto, anexos,
      whats: `Novo briefing: ${dados.empresa} (${protocolo})${contrato ? `\nContrato nº ${contrato.numero}: ${statusContrato(contrato)}\nSua via: ${viaLink('contratada')}` : ''}`,
    });
    const resposta = { ok: true, protocolo, md, entregue: canais, contrato: contrato ? { ...publico(contrato), token: contrato.token } : null };
    // o envio já está gravado: uma falha aqui não pode virar erro para quem enviou
    if (chave) await env.DOCS.put(chave, JSON.stringify({ conteudo: assinaturaEnvio, resposta }), { expirationTtl: 2 * 86400 }).catch((e) => console.log('memória do envio falhou:', e.message));
    return json(resposta);
  }
}

// A Syntropic assina a via dela pelo link que só chega no e-mail da equipe (token_contratada).
async function assinarContratada(req, env, ctx, id) {
  if (!(await limitar(env, `assinar:${ip(req)}`, 10, 3600))) return erro('Muitas tentativas. Tente de novo em 1 hora.', 429);
  const corpo = await lerJson(req);
  const c = await env.DOCS.get(`contrato:${id}`, 'json');
  if (!c || !c.token_contratada || !iguais(String(corpo.t || ''), c.token) || !iguais(String(corpo.k || ''), c.token_contratada)) return erro('Contrato não encontrado ou link inválido.', 404);
  if (c.modo !== 'eletronica') return erro('Este contrato é para assinar no papel.', 409);
  if (c.assinaturas.contratada) return erro('A via da contratada já está assinada.', 409);
  if (corpo.aceite !== true) return erro('Marque que confere e concorda com o contrato.');
  const em = agora();
  c.assinaturas.contratada = { nome: CONFIG.contratada.nome, doc: soDigitos(env.DOC_CONTRATADA || ''), imagem: validaImagem(corpo.imagem),
    metodo: corpo.metodo === 'foto' ? 'foto' : 'desenho', em, ip: ip(req), cidade: req.cf?.city || '',
    agente: (req.headers.get('user-agent') || '').slice(0, 300), hash_modelo: c.hash };
  await env.DOCS.put(`contrato:${c.id}`, JSON.stringify(c), { metadata: { numero: c.numero, cliente: c.cliente.c_nome, criado: c.criado } });
  const via = `${base(req, env)}/briefing/via?id=${c.id}&t=${c.token}&lado=cliente`;
  await entregar(env, ctx, {
    assunto: `Contrato nº ${c.numero} assinado pelas duas partes`, anexos: [],
    texto: `Contrato nº ${c.numero} (${c.cliente.c_nome}) assinado pelas duas partes em ${dataHoraBR(em)}.\nVia do cliente: ${via}`,
    whats: `Contrato nº ${c.numero} assinado pelas duas partes.`,
  });
  return json({ ok: true, contrato: publico(c) });
}

async function api(req, env, ctx, url) {
  const p = url.pathname.replace(/\/+$/, '');
  // a configuração não usa o armazenamento: responde mesmo sem KV (prévia local, pente fino)
  if (p === '/api/briefing/config' && req.method === 'GET') return json({ ok: true, docContratada: docContratadaPublico(env) });
  // o formulário pergunta se as condições especiais do link valem antes de mostrá-las
  if (p === '/api/briefing/condicao' && req.method === 'GET') {
    const t = termosDoLink(url.searchParams);
    return json({ ok: true, valida: !t || await condicaoValida(env, t) });
  }
  if (!env.DOCS) return erro('Armazenamento (KV) não configurado.', 500);
  let m;
  if (p === '/api/briefing/enviar' && req.method === 'POST') return enviar(req, env, ctx);
  if ((m = /^\/api\/briefing\/contrato\/([\w-]{6,40})$/.exec(p)) && req.method === 'GET') {
    const c = await env.DOCS.get(`contrato:${m[1]}`, 'json');
    if (!c || !iguais(url.searchParams.get('t') || '', c.token)) return erro('Contrato não encontrado ou link inválido.', 404);
    const daContratada = !!c.token_contratada && iguais(url.searchParams.get('k') || '', c.token_contratada);
    return json({ ok: true, contrato: publico(c), pode_assinar_contratada: daContratada && c.modo === 'eletronica' && !c.assinaturas.contratada });
  }
  if ((m = /^\/api\/briefing\/contrato\/([\w-]{6,40})\/assinar$/.exec(p)) && req.method === 'POST') return assinarContratada(req, env, ctx, m[1]);
  if ((m = /^\/api\/briefing\/verificar\/([\w-]{6,40})$/.exec(p)) && req.method === 'GET') {
    const c = await env.DOCS.get(`contrato:${m[1]}`, 'json');
    if (!c) return erro('Não encontrado.', 404);
    return json({ ok: true, numero: c.numero, hash: c.hash, situacao: statusContrato(c), criado: c.criado,
      contratante_em: c.assinaturas.contratante?.em || null, contratada_em: c.assinaturas.contratada?.em || null });
  }
  return erro('Rota não encontrada.', 404);
}

export async function briefingApi(req, env, ctx) {
  const url = new URL(req.url);
  try { return await api(req, env, ctx, url); }
  catch (e) { if (e instanceof HttpErro) return erro(e.message, e.status); console.log(e.stack); return erro('Erro interno. Tente de novo.', 500); }
}
