import assert from 'node:assert/strict';
import test from 'node:test';
import { politicaDeConteudo } from '../../worker/csp.mjs';

const politicaOriginal = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  'upgrade-insecure-requests',
].join('; ');
const diretivas = (politica) => Object.fromEntries(politica.split('; ').map((parte) => {
  const [nome, ...fontes] = parte.split(' ');
  return [nome, fontes];
}));

test('mantém a política original em todas as páginas e caminhos parecidos', () => {
  for (const caminho of ['/', '/modelos', '/contato', '/api/briefing/teste', '/modelos-demo/casa-vell/', '/modelos-demo/vira-folha-outro/', '/modelos-demo/vira-folha/arquivo.html', '/outro/modelos-demo/vira-folha/']) {
    assert.equal(politicaDeConteudo(caminho), politicaOriginal, caminho);
  }
});

test('libera as mídias somente nas três formas do endereço do modelo', () => {
  const politica = politicaDeConteudo('/modelos-demo/vira-folha/');
  assert.notEqual(politica, politicaOriginal);
  assert.equal(politicaDeConteudo('/modelos-demo/vira-folha'), politica);
  assert.equal(politicaDeConteudo('/modelos-demo/vira-folha/index.html'), politica);
  const d = diretivas(politica);
  assert.ok(d['script-src'].includes('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'));
  assert.ok(d['img-src'].includes('https://images.higgs.ai'));
  assert.ok(d['font-src'].includes('https://fonts.gstatic.com/s/figtree/v9/_Xms-HUzqDCFdgfMm4S9DQ.woff2'));
  assert.deepEqual(d['media-src'], ["'self'", 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/']);
});

test('preserva as demais proteções e não permite origens genéricas', () => {
  const original = diretivas(politicaOriginal);
  const modelo = diretivas(politicaDeConteudo('/modelos-demo/vira-folha/'));
  for (const nome of ['default-src', 'style-src', 'object-src', 'base-uri', 'form-action', 'frame-ancestors', 'upgrade-insecure-requests']) {
    assert.deepEqual(modelo[nome], original[nome], nome);
  }
  for (const fontes of Object.values(modelo)) {
    assert.ok(!fontes.includes('*'));
    assert.ok(!fontes.includes('https:'));
    assert.ok(!fontes.includes("'unsafe-eval'"));
  }
});
