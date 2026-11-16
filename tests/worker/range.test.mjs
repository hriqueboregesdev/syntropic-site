import assert from 'node:assert/strict';
import test from 'node:test';
import { comRange } from '../../worker/range.mjs';

const corpo = new Uint8Array([...Array(100).keys()]);
const resposta = () => new Response(corpo, { status: 200, headers: { 'Content-Type': 'video/mp4', 'Content-Length': '100' } });
const pedido = (range) => new Request('https://x/modelos-demo/a/v.mp4', range ? { headers: { Range: range } } : {});
const bytes = async (r) => [...new Uint8Array(await r.arrayBuffer())];

test('responde 206 com o trecho pedido (o que o Safari do iPhone exige)', async () => {
  const r = await comRange(pedido('bytes=0-1'), resposta(), '/modelos-demo/a/v.mp4');
  assert.equal(r.status, 206);
  assert.equal(r.headers.get('Content-Range'), 'bytes 0-1/100');
  assert.equal(r.headers.get('Content-Length'), '2');
  assert.deepEqual(await bytes(r), [0, 1]);
});

test('aceita intervalo aberto e sufixo', async () => {
  const a = await comRange(pedido('bytes=98-'), resposta(), '/v.mp4');
  assert.equal(a.headers.get('Content-Range'), 'bytes 98-99/100');
  assert.deepEqual(await bytes(a), [98, 99]);
  const s = await comRange(pedido('bytes=-3'), resposta(), '/v.mp4');
  assert.equal(s.headers.get('Content-Range'), 'bytes 97-99/100');
  const f = await comRange(pedido('bytes=90-500'), resposta(), '/v.mp4');
  assert.equal(f.headers.get('Content-Range'), 'bytes 90-99/100');
});

test('fora do arquivo responde 416', async () => {
  const r = await comRange(pedido('bytes=100-'), resposta(), '/v.mp4');
  assert.equal(r.status, 416);
  assert.equal(r.headers.get('Content-Range'), 'bytes */100');
});

test('sem Range devolve 200 inteiro e anuncia Accept-Ranges', async () => {
  const r = await comRange(pedido(), resposta(), '/v.mp4');
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('Accept-Ranges'), 'bytes');
  assert.equal((await bytes(r)).length, 100);
});

test('não mexe em páginas, imagens e respostas de erro', async () => {
  const html = new Response('oi', { status: 200 });
  assert.equal(await comRange(pedido('bytes=0-1'), html, '/modelos/'), html);
  const erro = await comRange(pedido('bytes=0-1'), new Response('x', { status: 404 }), '/v.mp4');
  assert.equal(erro.status, 404);
});
