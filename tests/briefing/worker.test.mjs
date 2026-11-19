// Teste do envio do briefing + contrato pelo worker (KV em memória). Rodar com:
// node --import ./scripts/stub-cloudflare.mjs --test tests/briefing/worker.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { briefingApi } from '../../worker/briefing.js';
import { gerarContratoMd, limpaCliente, termosDoLink, sha256Hex } from '../../src/lib/briefing/core.js';

const kv = () => { const m = new Map(); return { get: async (k, t) => { const v = m.get(k); return v == null ? null : t === 'json' ? JSON.parse(v) : v; }, put: async (k, v) => { m.set(k, v); }, delete: async (k) => { m.delete(k); }, m }; };
const env = () => ({ DOCS: kv(), DOC_CONTRATADA: '00000000000' });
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
  const modelo = gerarContratoMd(limpaCliente(cliente), termosDoLink(new URLSearchParams(termos)), { docContratada: '000.000.000-00' });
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
  const modeloBarato = gerarContratoMd(limpaCliente(cliente), termosDoLink(new URLSearchParams('servicos=google')), { docContratada: '000.000.000-00' });
  const r = await enviar(e, { dados, cliente, termos: 'servicos=google,whatsapp', modo: 'eletronica', hash: await sha256Hex(modeloBarato), imagem: IMG, aceite: true, tempo_ms: 60000 });
  assert.equal(r.status, 409);
});

test('só o briefing, sem contrato', async () => {
  const r = await enviar(env(), { dados: { ...dados, plano: [] }, tempo_ms: 60000 });
  assert.equal(r.status, 200);
  assert.equal(r.corpo.contrato, null);
  assert.ok(r.corpo.md.includes('ainda não escolhidos'));
});
