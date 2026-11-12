import { escapeHtml, dataHoraBR } from './core.js';
import { $, api } from './ui.js';
const id = new URLSearchParams(location.search).get('id') || '';
export async function iniciarVerificar() {
  if (document.body.dataset.iniciarVerificar) return; document.body.dataset.iniciarVerificar = "1";
  await (async () => {
  const el0 = $('#res');
  if (!id) { el0.className = 'aviso atencao'; el0.innerHTML = '<p>Use o endereço de verificação impresso no rodapé do contrato.</p>'; return; }
  const r = await api(`/api/briefing/verificar/${encodeURIComponent(id)}`);
  const el = $('#res');
  if (!r.ok) { el.className = 'aviso erro'; el.innerHTML = '<p>Contrato não encontrado.</p>'; return; }
  el.className = 'painel';
  el.innerHTML = `<h2>Contrato nº ${escapeHtml(r.numero)}</h2>
    <p>Situação: <b>${escapeHtml(r.status)}</b></p>
    <p>Gerado em ${dataHoraBR(r.criado)}</p>
    <p>Contratante assinou: ${r.contratante_em ? dataHoraBR(r.contratante_em) : 'ainda não'}<br>Contratada assinou: ${r.contratada_em ? dataHoraBR(r.contratada_em) : 'ainda não'}</p>
    <p class="peq">Código de verificação do texto (SHA-256):<br><span class="dado">${escapeHtml(r.hash)}</span></p>
    <p class="peq suave">Se o código impresso na sua via for igual a este, o texto não foi alterado.</p>`;
})();
}
