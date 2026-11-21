// Teste do envio do briefing + contrato pelo worker (KV em memória). Rodar com:
// node --import ./scripts/stub-cloudflare.mjs --test tests/briefing/worker.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { briefingApi } from '../../worker/briefing.js';
import { gerarContratoMd, limpaCliente, termosDoLink, termosParaLink, sha256Hex, assinarCondicao } from '../../src/lib/briefing/core.js';

const kv = () => { const m = new Map(); return { get: async (k, t) => { const v = m.get(k); return v == null ? null : t === 'json' ? JSON.parse(v) : v; }, put: async (k, v) => { m.set(k, v); }, delete: async (k) => { m.delete(k); }, m }; };
const env = () => ({ DOCS: kv(), DOC_CONTRATADA: '12345678909', LINK_SECRET: 'segredo-de-teste' });
const DOC_PUBLICO = '***.456.789-**';
const ctx = { waitUntil: () => {} };
const IMG = 'data:image/png;base64,iVBORw0KGgo=';
const cliente = { c_tipo: 'pf', c_nome: 'Maria da Silva', c_doc: '529.982.247-25', c_end: 'Rua A, 100, Centro', c_cidade: 'Passos/MG', c_whats: '35999990000', portfolio: true };
const dados = { empresa: 'Clínica Sorriso', oquee: 'odontologia', whats: '35999990000', resp_nome: 'Maria da Silva', lgpd: true, plano: ['google', 'whatsapp'], w_catalogo: 'Limpeza, R$ 150' };

async function enviar(e, corpo) {
  const req = new Request('https://syntropicstudio.com.br/api/briefing/enviar', { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': '1.2.3.4' }, body: JSON.stringify(corpo) });
  const r = await briefingApi(req, e, ctx);
  return { status: r.status, corpo: await r.json() };
}

test('envio com contrato por serviço (Google + WhatsApp), assinatura eletrônica', async () => {
  const e = env();
  const termos = 'servicos=google,whatsapp&pagamento=entrada';
  const modelo = gerarContratoMd(limpaCliente(cliente), termosDoLink(new URLSearchParams(termos)), { docContratada: DOC_PUBLICO });
  const r = await enviar(e, { dados, cliente, termos, modo: 'eletronica', hash: await sha256Hex(modelo), imagem: IMG, metodo: 'desenho', aceite: true, tempo_ms: 60000, chave: 'teste-chave-1' });
  assert.equal(r.status, 200, JSON.stringify(r.corpo));
  assert.ok(r.corpo.contrato.md.includes('Perfil no Google') && r.corpo.contrato.md.includes('1.880,00'));
  assert.ok(r.corpo.md.includes('## WhatsApp Business') && !r.corpo.md.includes('## Site: textos'));
  // reenvio com a mesma chave devolve o mesmo resultado, sem criar outro contrato
  const r2 = await enviar(e, { dados, cliente, termos, modo: 'eletronica', hash: await sha256Hex(modelo), imagem: IMG, metodo: 'desenho', aceite: true, tempo_ms: 60000, chave: 'teste-chave-1' });
  assert.equal(r2.corpo.contrato.numero, r.corpo.contrato.numero);
});

test('preço não vem do navegador: contrato de outro plano recusa o hash', async () => {
  const e = env();
  const modeloBarato = gerarContratoMd(limpaCliente(cliente), termosDoLink(new URLSearchParams('servicos=google')), { docContratada: DOC_PUBLICO });
  const r = await enviar(e, { dados, cliente, termos: 'servicos=google,whatsapp', modo: 'eletronica', hash: await sha256Hex(modeloBarato), imagem: IMG, aceite: true, tempo_ms: 60000 });
  assert.equal(r.status, 409);
});

test('só o briefing, sem contrato', async () => {
  const r = await enviar(env(), { dados: { ...dados, plano: [] }, tempo_ms: 60000 });
  assert.equal(r.status, 200);
  assert.equal(r.corpo.contrato, null);
  assert.ok(r.corpo.md.includes('ainda não escolhidos'));
});

const get = async (e, caminho) => { const r = await briefingApi(new Request(`https://syntropicstudio.com.br${caminho}`), e, ctx); return { status: r.status, corpo: await r.json() }; };
const post = async (e, caminho, corpo) => { const r = await briefingApi(new Request(`https://syntropicstudio.com.br${caminho}`, { method: 'POST', headers: { 'content-type': 'application/json', 'cf-connecting-ip': '5.6.7.8' }, body: JSON.stringify(corpo) }), e, ctx); return { status: r.status, corpo: await r.json() }; };
const modeloDe = async (termos) => sha256Hex(gerarContratoMd(limpaCliente(cliente), termosDoLink(new URLSearchParams(termos)), { docContratada: DOC_PUBLICO }));

test('CPF da contratada: mascarado na configuração pública, completo só na via do contrato', async () => {
  const e = env();
  const cfg = await get(e, '/api/briefing/config');
  assert.equal(cfg.corpo.docContratada, DOC_PUBLICO);
  const termos = 'servicos=google';
  const r = await enviar(e, { dados, cliente, termos, modo: 'eletronica', hash: await modeloDe(termos), imagem: IMG, aceite: true, tempo_ms: 60000 });
  assert.equal(r.status, 200, JSON.stringify(r.corpo));
  assert.ok(r.corpo.contrato.md.includes('123.456.789-09'));
});

test('condição especial sem assinatura válida é recusada; com a assinatura da Syntropic, vale', async () => {
  const e = env();
  const forjado = 'servicos=site,google&lancamento=1&prazo=3';
  assert.equal((await get(e, `/api/briefing/condicao?${forjado}`)).corpo.valida, false);
  const r1 = await enviar(e, { dados, cliente, termos: forjado, modo: 'eletronica', hash: await modeloDe(forjado), imagem: IMG, aceite: true, tempo_ms: 60000 });
  assert.equal(r1.status, 403);
  // assinatura de outro plano também não vale
  const t = termosDoLink(new URLSearchParams('servicos=site,google&lancamento=1'));
  t.sig = await assinarCondicao(t, 'segredo-de-teste');
  const outro = termosParaLink(t).replace('lancamento=1', 'lancamento=1&prazo=3');
  assert.equal((await get(e, `/api/briefing/condicao?${outro}`)).corpo.valida, false);
  const certo = termosParaLink(t);
  assert.equal((await get(e, `/api/briefing/condicao?${certo}`)).corpo.valida, true);
  const r2 = await enviar(e, { dados, cliente, termos: certo, modo: 'eletronica', hash: await modeloDe(certo), imagem: IMG, aceite: true, tempo_ms: 60000 });
  assert.equal(r2.status, 200, JSON.stringify(r2.corpo));
  assert.ok(r2.corpo.contrato.md.includes('990,00'));
  // sem LINK_SECRET no Worker, nenhuma condição especial vale
  const semSegredo = { ...env(), LINK_SECRET: undefined };
  assert.equal((await get(semSegredo, `/api/briefing/condicao?${certo}`)).corpo.valida, false);
});

test('a Syntropic assina a via dela só com o token da contratada', async () => {
  const e = env();
  const termos = 'servicos=google';
  const r = await enviar(e, { dados, cliente, termos, modo: 'eletronica', hash: await modeloDe(termos), imagem: IMG, aceite: true, tempo_ms: 60000 });
  const { id, token } = r.corpo.contrato;
  assert.equal(r.corpo.contrato.token_contratada, undefined);
  const k = JSON.parse(e.DOCS.m.get(`contrato:${id}`)).token_contratada;
  assert.equal((await get(e, `/api/briefing/contrato/${id}?t=${token}`)).corpo.pode_assinar_contratada, false);
  assert.equal((await get(e, `/api/briefing/contrato/${id}?t=${token}&k=${k}`)).corpo.pode_assinar_contratada, true);
  assert.equal((await post(e, `/api/briefing/contrato/${id}/assinar`, { t: token, k: 'errado-errado', imagem: IMG, aceite: true })).status, 404);
  const ok = await post(e, `/api/briefing/contrato/${id}/assinar`, { t: token, k, imagem: IMG, aceite: true });
  assert.equal(ok.status, 200, JSON.stringify(ok.corpo));
  assert.equal(ok.corpo.contrato.status, 'assinado pelas duas partes');
  assert.equal((await post(e, `/api/briefing/contrato/${id}/assinar`, { t: token, k, imagem: IMG, aceite: true })).status, 409);
});

test('medição agregada: conta toques válidos, ignora lixo e só mostra com a chave', async () => {
  const { registrarEvento, lerMetricas } = await import('../../worker/eventos.js');
  const e = env();
  const ev = (corpo) => registrarEvento(new Request('https://syntropicstudio.com.br/api/evento', { method: 'POST', body: JSON.stringify(corpo) }), e);
  await ev({ t: 'whatsapp', p: '/servicos' }); await ev({ t: 'whatsapp', p: '/servicos/' }); await ev({ t: 'briefing', p: '/' });
  await ev({ t: 'hack', p: '/' }); await ev({ t: 'email', p: '<script>' });
  const negado = await lerMetricas(new URL('https://x/api/metricas?chave=errada'), e);
  assert.equal(negado.status, 403);
  const r = await (await lerMetricas(new URL('https://x/api/metricas?chave=segredo-de-teste'), e)).json();
  assert.deepEqual(r.total, [{ toque: 'whatsapp', pagina: '/servicos', vezes: 2 }, { toque: 'briefing', pagina: '/', vezes: 1 }]);
});
