// Gera o link do briefing com condição especial (lançamento, prazo, entrada ou assistente), assinado com o LINK_SECRET.
// O mesmo segredo precisa estar no Worker (painel > Workers > syntropic-studio > Settings > Variables and Secrets).
//
// Uso:
//   LINK_SECRET=... node scripts/link-condicao.mjs servicos=site,google lancamento=1
//   LINK_SECRET=... node scripts/link-condicao.mjs servicos=site,google,whatsapp prazo=20 entrada=30 pagamento=entrada
//
// Sem condição especial não precisa de assinatura: o link comum /briefing/preencher?servicos=... já serve.
import { termosDoLink, termosParaLink, temCondicaoEspecial, assinarCondicao, CONFIG } from '../src/lib/briefing/core.js';

const segredo = process.env.LINK_SECRET;
const params = new URLSearchParams(process.argv.slice(2).join('&'));
const termos = termosDoLink(params);
if (!termos) {
  console.error('Informe os serviços, por exemplo: servicos=site,google');
  process.exit(1);
}
if (params.get('lancamento') === '1' && !termos.lancamento) {
  console.error(`A condição de lançamento só vale para o pacote ${CONFIG.pacotes[CONFIG.lancamento.pacote].nome}.`);
  process.exit(1);
}
if (temCondicaoEspecial(termos)) {
  if (!segredo) {
    console.error('Defina LINK_SECRET (o mesmo segredo configurado no Worker).');
    process.exit(1);
  }
  termos.sig = await assinarCondicao(termos, segredo);
}
console.log(`https://syntropicstudio.com.br/briefing/preencher?${termosParaLink(termos)}`);
