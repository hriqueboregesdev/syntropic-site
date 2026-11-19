// Testes do núcleo do briefing e do contrato (19/11/2026): todas as combinações de serviços, formas de pagamento,
// assistência, lançamento e tipo de contratante. Rodar com: node --test tests/briefing/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONFIG, termosDoLink, termosParaLink, valorDoPlano, gerarContratoMd, gerarBriefingMd, limpaBriefing, limpaCliente,
  validarCliente, porExtenso, reaisPorExtenso, normalizaServicos,
} from '../../src/lib/briefing/core.js';

const COMBOS = [['site'], ['google'], ['whatsapp'], ['site', 'google'], ['site', 'whatsapp'], ['google', 'whatsapp'], ['site', 'google', 'whatsapp']];
const PF = limpaCliente({ c_tipo: 'pf', c_nome: 'Maria da Silva', c_doc: '529.982.247-25', c_end: 'Rua A, 100, Centro, 37900-000', c_cidade: 'Passos/MG', c_email: 'maria@exemplo.com', c_whats: '(35) 99999-0000', portfolio: true });
const PJ = limpaCliente({ c_tipo: 'pj', c_nome: 'Clínica Exemplo Ltda', c_doc: '11.222.333/0001-81', c_rep_nome: 'João Souza', c_rep_cpf: '529.982.247-25', c_end: 'Av. B, 200, Centro, 37900-000', c_cidade: 'Passos/MG', c_whats: '35999990000' });

test('clientes de teste são válidos', () => {
  assert.deepEqual(validarCliente(PF), {});
  assert.deepEqual(validarCliente(PJ), {});
});

test('valores: avulsos, pacotes e lançamento', () => {
  const v = (s, extra = {}) => valorDoPlano({ servicos: s, ...extra }).total;
  assert.equal(v(['site']), 1190);
  assert.equal(v(['google']), 490);
  assert.equal(v(['whatsapp']), 1390);
  assert.equal(v(['site', 'google']), 1490);           // Essencial
  assert.equal(v(['site', 'google', 'whatsapp']), 2690); // Completo
  assert.equal(v(['site', 'whatsapp']), 2580);         // sem pacote: soma
  assert.equal(v(['google', 'whatsapp']), 1880);
  assert.equal(v(['site', 'google'], { lancamento: true }), 990);
  assert.equal(v(['site'], { lancamento: true }), 1190); // lançamento só vale no Essencial
  assert.equal(valorDoPlano({ servicos: ['site', 'google', 'whatsapp'] }).economia, 380);
});

test('termos do link: serviços, compatibilidade e regras', () => {
  assert.equal(termosDoLink(new URLSearchParams('')), null);
  assert.equal(termosDoLink(new URLSearchParams('servicos=xyz')), null);
  assert.deepEqual(termosDoLink(new URLSearchParams('pacote=completo')).servicos, ['site', 'google', 'whatsapp']);
  assert.deepEqual(termosDoLink(new URLSearchParams('servicos=whatsapp,site,site')).servicos, ['site', 'whatsapp']);
  assert.equal(termosDoLink(new URLSearchParams('servicos=google&mensal=1')).mensal, false); // assistência acompanha o site
  assert.equal(termosDoLink(new URLSearchParams('servicos=site,google&lancamento=1')).lancamento, true);
  assert.equal(termosDoLink(new URLSearchParams('servicos=site,google,whatsapp&lancamento=1')).lancamento, false);
  const t = termosDoLink(new URLSearchParams('servicos=site,google&pagamento=entrada&mensal=1&prazo=10'));
  assert.deepEqual(termosDoLink(new URLSearchParams(termosParaLink(t))), t);
  assert.deepEqual(normalizaServicos('GOOGLE, site'), ['site', 'google']);
});

for (const servicos of COMBOS) {
  for (const pagamento of ['vista', 'entrada']) {
    for (const cli of [PF, PJ]) {
      const nome = `contrato: ${servicos.join('+')}, ${pagamento}, ${cli.c_tipo}`;
      test(nome, () => {
        const termos = termosDoLink(new URLSearchParams(`servicos=${servicos.join(',')}&pagamento=${pagamento}&mensal=1`));
        const md = gerarContratoMd(cli, termos, { numero: '2026/001', data: '19 de novembro de 2026', docContratada: '000.000.000-00' });
        const v = valorDoPlano(termos);
        // sem marcas de modelo, nada indefinido
        for (const ruim of ['{{', 'undefined', 'NaN', 'null', '[CPF DA CONTRATADA]']) assert.ok(!md.includes(ruim), `${ruim} no contrato`);
        // cada serviço escolhido aparece no objeto; os não escolhidos aparecem como fora do contrato
        for (const id of CONFIG.ordem) {
          const nomeServ = `**${CONFIG.servicos[id].nome}**`;
          assert.equal(md.includes(nomeServ), servicos.includes(id), `${id} no objeto`);
        }
        // valor certo, por extenso
        assert.ok(md.includes(`R$ ${v.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} (${reaisPorExtenso(v.total)})`), 'valor por extenso');
        if (v.pacote) assert.ok(md.includes(`pacote **${v.pacote.nome}**`));
        // numeração: o item "N.x" sempre pertence à cláusula N
        let clausula = 0;
        const ord = md.match(/## CLÁUSULA [^.]+\./g);
        for (const linha of md.split('\n')) {
          if (linha.startsWith('## CLÁUSULA')) clausula++;
          const m = /^(\d+)\.\d+\. /.exec(linha);
          if (m) assert.equal(Number(m[1]), clausula, `item ${linha.slice(0, 12)} fora da cláusula ${clausula}`);
        }
        assert.ok(ord.length >= 11);
        // cláusulas que dependem dos serviços
        assert.equal(md.includes('DA ASSISTÊNCIA MENSAL'), servicos.includes('site'));
        assert.equal(md.includes('DAS PLATAFORMAS DE TERCEIROS'), servicos.includes('google') || servicos.includes('whatsapp'));
        assert.equal(md.includes('catálogo com até 30'), servicos.includes('whatsapp'));
        if (pagamento === 'entrada') assert.ok(md.includes('em duas parcelas'));
        // pessoa jurídica: representante e CNPJ
        if (cli.c_tipo === 'pj') assert.ok(md.includes('CNPJ sob o nº 11.222.333/0001-81') && md.includes('João Souza'));
      });
    }
  }
}

test('contrato com assistente virtual (link com ia=1)', () => {
  const t = termosDoLink(new URLSearchParams('servicos=whatsapp&ia=1'));
  const md = gerarContratoMd(PF, t, { numero: '2026/002', data: 'hoje', docContratada: '000.000.000-00' });
  assert.ok(md.includes('DO ASSISTENTE VIRTUAL'));
  assert.ok(md.includes('não substitui o atendimento humano'));
  assert.ok(!md.includes('assistente virtual ou atendimento automatizado por inteligência artificial'));
});

test('briefing .md traz só as partes dos serviços escolhidos', () => {
  const dados = limpaBriefing({ empresa: 'Clínica Exemplo', oquee: 'odontologia', whats: '35999990000', w_catalogo: 'Limpeza — R$ 150\nClareamento — R$ 600', w_faq: 'Aceita convênio? Não.', g_categoria: 'Dentista', lgpd: true, plano: 'google,whatsapp' });
  const md = gerarBriefingMd(dados, { protocolo: 'B2026-TESTE', data: 'hoje' });
  assert.ok(md.includes('## Perfil no Google') && md.includes('## WhatsApp Business'));
  assert.ok(!md.includes('## Site: textos e tom'));
  assert.ok(md.includes('Catálogo (2 itens)'));
  assert.ok(md.includes('### Perfil no Google (equipe)') && md.includes('### WhatsApp Business (equipe)'));
  assert.ok(!md.includes('### Site (Claude Code)'));
  assert.ok(!md.includes('undefined'));
});

test('números por extenso', () => {
  assert.equal(porExtenso(1490), 'mil quatrocentos e noventa');
  assert.equal(porExtenso(2690), 'dois mil seiscentos e noventa');
  assert.equal(reaisPorExtenso(1345), 'mil trezentos e quarenta e cinco reais');
  assert.equal(porExtenso(7), 'sete');
});
