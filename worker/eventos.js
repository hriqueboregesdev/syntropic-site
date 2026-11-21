// Medição agregada dos toques em WhatsApp, e-mail e briefing (21/11/2026). Sem cookies, sem IP, sem identificar ninguém:
// só "tipo do toque" e "página", somados por dia no KV DOCS (chave ev:AAAA-MM-DD). Números aproximados: o KV não soma
// gravações simultâneas, e a contagem para em TETO por dia para nunca gastar as gravações que o briefing usa.
// Leitura: GET /api/metricas?chave=<LINK_SECRET>&dias=30
const TIPOS = new Set(['whatsapp', 'email', 'briefing']);
const TETO = 400;
const H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const dia = (d = new Date()) => d.toISOString().slice(0, 10);
const iguais = (a, b) => { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };

export async function registrarEvento(req, env) {
  if (!env.DOCS) return new Response(null, { status: 204 });
  let corpo = {};
  try { const txt = await req.text(); if (txt.length < 500) corpo = JSON.parse(txt); } catch { /* ignora */ }
  const t = String(corpo.t || ''), p = String(corpo.p || '');
  if (!TIPOS.has(t) || !/^\/[\w\-/]{0,80}$/.test(p)) return new Response(null, { status: 204 });
  const k = `ev:${dia()}`;
  try {
    const atual = (await env.DOCS.get(k, 'json')) || {};
    const total = Object.values(atual).reduce((s, n) => s + n, 0);
    if (total < TETO) {
      const chave = `${t} ${p.replace(/\/$/, '') || '/'}`;
      atual[chave] = (atual[chave] || 0) + 1;
      await env.DOCS.put(k, JSON.stringify(atual), { expirationTtl: 400 * 86400 });
    }
  } catch (e) { console.log('evento não registrado:', e.message); }
  return new Response(null, { status: 204 });
}

export async function lerMetricas(url, env) {
  const chave = url.searchParams.get('chave') || '';
  if (!env.LINK_SECRET || !iguais(chave, env.LINK_SECRET)) return new Response(JSON.stringify({ ok: false, erro: 'Não autorizado.' }), { status: 403, headers: H });
  const dias = Math.min(90, Math.max(1, Number(url.searchParams.get('dias')) || 30));
  const porDia = {}, soma = {};
  for (let i = 0; i < dias; i++) {
    const d = dia(new Date(Date.now() - i * 86400000));
    const v = await env.DOCS.get(`ev:${d}`, 'json');
    if (!v) continue;
    porDia[d] = v;
    for (const [c, n] of Object.entries(v)) soma[c] = (soma[c] || 0) + n;
  }
  const total = Object.entries(soma).sort((a, b) => b[1] - a[1]).map(([c, n]) => ({ toque: c.split(' ')[0], pagina: c.split(' ')[1], vezes: n }));
  return new Response(JSON.stringify({ ok: true, dias, total, porDia }, null, 2), { headers: H });
}
