// Utilitários de interface compartilhados
import { mascaraTelefone, mascaraDoc, mascaraMoeda, validaDoc, telefoneValido } from './core.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export async function api(caminho, { metodo = 'GET', corpo } = {}) {
  let r;
  try {
    r = await fetch(caminho, {
      method: metodo, credentials: 'same-origin',
      headers: corpo ? { 'content-type': 'application/json' } : {},
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
  } catch {
    return { ok: false, erro: 'Sem conexão. Confira a internet e tente de novo.', status: 0 };
  }
  let dados = {};
  try { dados = await r.json(); } catch { dados = { ok: false, erro: 'Resposta inesperada do servidor.' }; }
  return { ...dados, status: r.status };
}

export const LS = {
  get(k, padrao = null) { try { const v = localStorage.getItem(k); return v == null ? padrao : JSON.parse(v); } catch { return padrao; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch { /* sem armazenamento */ } },
};

export function baixar(nome, conteudo, tipo = 'text/markdown;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = Object.assign(document.createElement('a'), { href: url, download: nome });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function copiar(texto, botao) {
  let ok = false;
  try { await navigator.clipboard.writeText(texto); ok = true; } catch {
    const t = Object.assign(document.createElement('textarea'), { value: texto });
    document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    t.remove();
  }
  if (botao) { const orig = botao.textContent; botao.textContent = ok ? 'Copiado ✓' : 'Não deu para copiar'; setTimeout(() => { botao.textContent = orig; }, 2000); }
  return ok;
}

export function aviso(el, tipo, html) {
  el.className = `aviso ${tipo}`; el.innerHTML = html; el.hidden = false;
  el.setAttribute('role', tipo === 'erro' ? 'alert' : 'status');
}

// Máscaras: <input data-mascara="tel|doc|moeda">
export function ligarMascaras(raiz = document) {
  const fns = { tel: mascaraTelefone, doc: mascaraDoc, moeda: mascaraMoeda };
  for (const el of $$('input[data-mascara]', raiz)) {
    const fn = fns[el.dataset.mascara];
    if (!fn) continue;
    el.addEventListener('input', () => {
      const fim = el.selectionStart === el.value.length;
      el.value = fn(el.value);
      if (fim) el.setSelectionRange(el.value.length, el.value.length);
    });
    if (el.value) el.value = fn(el.value);
  }
}

// Mostra/limpa erro acessível num campo
export function marcarErro(el, msg) {
  if (!el) return;
  const id = `${el.name || el.id}-erro`;
  let span = document.getElementById(id);
  if (msg) {
    el.setAttribute('aria-invalid', 'true');
    if (!span) { span = Object.assign(document.createElement('span'), { id, className: 'msg-erro' }); const op = el.closest('.opcao'); if (op) op.after(span); else (el.closest('.campo') || el.parentElement).append(span); }
    span.textContent = msg;
    const desc = new Set((el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean)); desc.add(id);
    el.setAttribute('aria-describedby', [...desc].join(' '));
  } else {
    el.removeAttribute('aria-invalid');
    span?.remove();
  }
}

export function validarCampoBasico(el) {
  const v = (el.value || '').trim();
  if (el.required && !v) return 'Este campo é obrigatório.';
  if (v && el.dataset.mascara === 'tel' && !telefoneValido(v)) return 'Confira o número com DDD. Ex.: (35) 99999-9999';
  if (v && el.dataset.mascara === 'doc' && !validaDoc(v)) return 'CPF ou CNPJ inválido. Confira os números.';
  if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'E-mail inválido.';
  return '';
}

// Reduz foto (assinatura em papel ou contrato assinado) antes de enviar
export function lerImagem(file, maxLado = 1400, qualidade = 0.82) {
  return new Promise((res, rej) => {
    if (!file || !/^image\//.test(file.type)) return rej(new Error('Escolha uma imagem (JPG ou PNG).'));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, maxLado / Math.max(img.width, img.height));
      const c = Object.assign(document.createElement('canvas'), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', qualidade));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Não deu para abrir essa imagem.')); };
    img.src = url;
  });
}

// Campo de assinatura: desenhar com o dedo/mouse ou enviar foto
export function criarAssinatura(raiz) {
  raiz.innerHTML = `
    <div class="abas" role="tablist" aria-label="Como assinar">
      <button type="button" role="tab" aria-selected="true" data-aba="desenho">Desenhar com o dedo</button>
      <button type="button" role="tab" aria-selected="false" data-aba="foto">Enviar foto da assinatura</button>
    </div>
    <div data-painel="desenho">
      <div class="ass-area"><canvas aria-label="Área para desenhar a assinatura"></canvas><div class="dica-ass">Assine aqui com o dedo</div></div>
      <div class="acoes"><button type="button" class="btn texto" data-limpar>Limpar e assinar de novo</button></div>
    </div>
    <div data-painel="foto" hidden>
      <p class="peq suave">Assine num papel branco com caneta escura, tire uma foto bem de perto e envie.</p>
      <input type="file" accept="image/*" capture="environment" aria-label="Foto da assinatura">
      <img class="ass-previa" alt="Prévia da assinatura enviada" hidden>
    </div>`;
  const canvas = $('canvas', raiz), g = canvas.getContext('2d');
  let desenhou = false, ativo = false, metodo = 'desenho', foto = null, ultimo = null;
  const ajustar = () => {
    const r = canvas.getBoundingClientRect(), dpr = Math.max(1, window.devicePixelRatio || 1);
    if (!r.width) return;
    const copia = desenhou ? canvas.toDataURL() : null;
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineWidth = 2.6; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#141413';
    if (copia) { const i = new Image(); i.onload = () => g.drawImage(i, 0, 0, r.width, r.height); i.src = copia; }
  };
  const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  canvas.addEventListener('pointerdown', (e) => { ativo = true; ultimo = pos(e); canvas.setPointerCapture(e.pointerId); g.beginPath(); g.arc(ultimo.x, ultimo.y, 1.2, 0, Math.PI * 2); g.fillStyle = '#141413'; g.fill(); e.preventDefault(); });
  canvas.addEventListener('pointermove', (e) => {
    if (!ativo) return;
    const p = pos(e);
    g.beginPath(); g.moveTo(ultimo.x, ultimo.y); g.lineTo(p.x, p.y); g.stroke();
    if (Math.hypot(p.x - ultimo.x, p.y - ultimo.y) > 0.5) desenhou = true;
    ultimo = p; e.preventDefault();
  });
  const fim = () => { ativo = false; if (desenhou) raiz.dispatchEvent(new Event('mudou')); };
  canvas.addEventListener('pointerup', fim); canvas.addEventListener('pointercancel', fim);
  $('[data-limpar]', raiz).addEventListener('click', () => { g.clearRect(0, 0, canvas.width, canvas.height); desenhou = false; raiz.dispatchEvent(new Event('mudou')); });
  for (const b of $$('[data-aba]', raiz)) b.addEventListener('click', () => {
    metodo = b.dataset.aba;
    for (const x of $$('[data-aba]', raiz)) x.setAttribute('aria-selected', String(x === b));
    for (const p of $$('[data-painel]', raiz)) p.hidden = p.dataset.painel !== metodo;
    if (metodo === 'desenho') requestAnimationFrame(ajustar);
    raiz.dispatchEvent(new Event('mudou'));
  });
  const inp = $('input[type=file]', raiz), prev = $('.ass-previa', raiz);
  inp.addEventListener('change', async () => {
    try { foto = await lerImagem(inp.files[0], 900, 0.8); prev.src = foto; prev.hidden = false; }
    catch (e) { foto = null; prev.hidden = true; alert(e.message); }
    raiz.dispatchEvent(new Event('mudou'));
  });
  new ResizeObserver(() => ajustar()).observe(canvas);
  ajustar();
  return {
    get metodo() { return metodo; },
    temAssinatura: () => (metodo === 'desenho' ? desenhou : !!foto),
    imagem() {
      if (metodo === 'foto') return foto;
      if (!desenhou) return null;
      // recorta em fundo branco, PNG leve
      const r = canvas.getBoundingClientRect();
      const out = Object.assign(document.createElement('canvas'), { width: Math.round(r.width), height: Math.round(r.height) });
      const o = out.getContext('2d'); o.fillStyle = '#fff'; o.fillRect(0, 0, out.width, out.height); o.drawImage(canvas, 0, 0, out.width, out.height);
      return out.toDataURL('image/png');
    },
  };
}
