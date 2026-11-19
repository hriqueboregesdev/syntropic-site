import { CONFIG, mdParaHtml, escapeHtml, dataHoraBR, mascaraDoc, linkWhatsApp } from './core.js';
import { $, api, aviso } from './ui.js';

// Lidos a cada abertura da via (a navegação interna reaproveita o módulo, então nada fica fixo na importação).
let q, id, t, lado, papel, ios;
function lerLink() {
  q = new URLSearchParams(location.search);
  id = q.get('id') || ''; t = q.get('t') || '';
  lado = ['cliente', 'contratada', 'ambas'].includes(q.get('lado')) ? q.get('lado') : 'cliente';
  papel = q.get('papel') === '1';
  ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function bloco(rot, nome, extra, a) {
  if (a && !papel) {
    return `<div class="bloco-ass"><div class="img"><img src="${a.imagem}" alt="Assinatura de ${escapeHtml(a.nome)}"></div>
      <div class="quem"><b>${rot}</b><br>${escapeHtml(a.nome)}, CPF ${escapeHtml(mascaraDoc(a.doc))}<br>Assinado eletronicamente em ${dataHoraBR(a.em)}</div></div>`;
  }
  return `<div class="bloco-ass"><div class="img"></div><div class="quem"><b>${rot}</b><br>${escapeHtml(nome)}${extra ? `<br>${escapeHtml(extra)}` : ''}<br>Data:</div></div>`;
}

function folha(c, qual) {
  const s = c.assinaturas, reg = [s.contratante, s.contratada].filter(Boolean);
  const nomeCli = c.contratante.tipo === 'pj' ? c.contratante.rep : c.contratante.nome;
  const extraCli = c.contratante.tipo === 'pj' ? `pela ${c.contratante.nome}` : '';
  return `<article class="folha">
    <div class="cab"><span class="marca">Syntropic</span><div class="qual">${qual}<br><span class="dado">Nº ${escapeHtml(c.numero)}</span></div></div>
    <div class="doc">${mdParaHtml(c.md)}</div>
    <div class="assinaturas">
      ${bloco('CONTRATANTE', nomeCli, extraCli, s.contratante)}
      ${bloco('CONTRATADA', CONFIG.contratada.nome, CONFIG.contratada.marca, s.contratada)}
    </div>
    <div class="testemunhas">
      <div class="bloco-ass"><div class="img"></div><div class="quem">Testemunha 1<br>Nome e CPF:</div></div>
      <div class="bloco-ass"><div class="img"></div><div class="quem">Testemunha 2<br>Nome e CPF:</div></div>
    </div>
    <div class="verif">Código de verificação do texto (SHA-256): <span class="dado">${escapeHtml(c.hash)}</span>
      ${reg.length && !papel ? `<br>Registro da assinatura eletrônica: ${reg.map((a) => `${escapeHtml(a.nome)}, ${dataHoraBR(a.em)}, IP ${escapeHtml(a.ip)}, ${a.metodo === 'foto' ? 'foto da assinatura' : 'assinatura feita na tela'}`).join('; ')}.` : ''}
      <br>Conferir autenticidade: ${escapeHtml(location.origin)}/briefing/verificar?id=${escapeHtml(c.id)}</div>
  </article>`;
}

/** Liga a via ao contrato do link. Devolve a limpeza: tira os ouvintes de impressão ao sair da página. */
export function iniciarVia() {
  lerLink();
  const ac = new AbortController();
  (async () => {
  if (!id || !t) { $('#carregando').hidden = true; aviso($('#falha'), 'atencao', '<p>Abra a sua via pelo link que você recebeu ao assinar o contrato.</p><p>Não encontrou? Fale conosco pelo WhatsApp que a gente reenvia.</p>'); return; }
  const r = await api(`/api/briefing/contrato/${encodeURIComponent(id)}?t=${encodeURIComponent(t)}`);
  $('#carregando').hidden = true;
  if (!r.ok) { aviso($('#falha'), 'erro', `<p>${escapeHtml(r.erro || 'Não deu para abrir o contrato.')}</p><p>Confira o link ou fale conosco pelo WhatsApp.</p>`); return; }
  const c = r.contrato;
  const vias = lado === 'ambas' ? ['Via do contratante', 'Via da contratada'] : [lado === 'cliente' ? 'Via do contratante' : 'Via da contratada'];
  $('#folhas').innerHTML = vias.map((v) => folha(c, v)).join('');
  const nomeVia = lado === 'ambas' ? 'duas vias' : lado === 'cliente' ? 'via do contratante' : 'via da contratada';
  // a aba fica "Syntropic Studio"; o nome do PDF (que vem do título) usa o número do contrato só na hora de imprimir
  const tituloPdf = `Contrato ${c.numero.replace('/', '-')} ${c.contratante.nome} (${nomeVia})`;
  window.addEventListener('beforeprint', () => { document.title = tituloPdf; }, { signal: ac.signal });
  window.addEventListener('afterprint', () => { document.title = 'Syntropic Studio'; }, { signal: ac.signal });
  $('#acoes').hidden = false; $('#dica-pdf').hidden = false;
  $('#dica-pdf').textContent = ios
    ? 'No iPhone: toque em "Baixar PDF ou imprimir". Na tela que abrir, toque em Compartilhar e depois em "Salvar em Arquivos".'
    : 'Para salvar em PDF: toque em "Baixar PDF ou imprimir" e escolha "Salvar como PDF" no destino.';
  $('#b-print').onclick = () => window.print();
  $('#b-zap').href = linkWhatsApp('', `Contrato nº ${c.numero} (${nomeVia}):\n${location.href.replace(/&imprimir=1/, '')}`);
  if (q.get('imprimir') === '1') setTimeout(() => window.print(), 600);
})();
  return () => { ac.abort(); document.title = 'Syntropic Studio'; };
}
