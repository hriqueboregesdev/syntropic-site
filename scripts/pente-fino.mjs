// Pente fino automático de um site ou modelo antes de mandar a cliente. Processo completo: docs/PENTE-FINO.md
// Uso:  node scripts/pente-fino.mjs <url> [<url> ...] [--saida relatorios/pente-fino] [--rapido]
// Ex.:  node scripts/pente-fino.mjs https://syntropicstudio.com.br/modelos-demo/terral-agro/
// Gera <saida>/<nome>.md e .json com bloqueios (corrigir antes de mandar) e avisos (olhar), além de capturas.
// O que um script não vê (Safari/iPhone real, sensação das animações, texto e direção de arte) fica na lista manual do doc.
import { chromium, devices } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const urls = args.filter((a) => /^https?:\/\//.test(a));
const saida = args.includes("--saida") ? args[args.indexOf("--saida") + 1] : "relatorios/pente-fino";
const rapido = args.includes("--rapido");
if (!urls.length) { console.error("uso: node scripts/pente-fino.mjs <url> [...] [--saida pasta] [--rapido]"); process.exit(2); }

const APARELHOS = [
  ["iPhone SE (320)", devices["iPhone SE"]],
  ["iPhone 13 (390)", devices["iPhone 13"]],
  ["Pixel 7 (412)", devices["Pixel 7"]],
  ["iPhone deitado", devices["iPhone 13 landscape"]],
  ["iPad Mini (768)", devices["iPad Mini"]],
  ["Desktop 1366", { viewport: { width: 1366, height: 800 } }],
  ["Desktop 1920", { viewport: { width: 1920, height: 1080 } }],
].filter((_, i) => !rapido || [1, 2, 5].includes(i));
const DOMINIOS_SUSPEITOS = /(pages\.dev|vercel\.app|netlify\.app|localhost|127\.0\.0\.1|exemplo\.com|example\.com)/i;

const nomeDe = (u) => new URL(u).pathname.replace(/^\/|\/$/g, "").replace(/[^\w-]+/g, "_") || "home";
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

async function rolarTudo(p) {
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= H; y += 400) { await p.evaluate((y) => scrollTo(0, y), y); await pausa(70); }
  await pausa(1500);
}

async function auditarAparelho(b, url, nome, opc, pasta) {
  const ctx = await b.newContext({ ...opc, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => {
    window.__cls = 0;
    try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: "layout-shift", buffered: true }); } catch {}
  });
  const p = await ctx.newPage();
  const erros = [];
  p.on("pageerror", (e) => erros.push("JS: " + String(e).slice(0, 200)));
  p.on("console", (m) => m.type() === "error" && !/cdn-cgi/.test(m.text()) && erros.push("console: " + m.text().slice(0, 200)));
  p.on("response", (r) => r.status() >= 400 && !/cdn-cgi/.test(r.url()) && erros.push(r.status() + " " + r.url()));
  await p.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await pausa(2000);
  await p.screenshot({ path: join(pasta, `${nomeDe(url)}--${nome.replace(/\W+/g, "-")}.png`) });

  const r = { aparelho: nome, erros };
  // largura: nada pode passar da tela (no celular isso faz a página "dançar" de lado)
  r.estouro = await p.evaluate(() => {
    const W = document.documentElement.clientWidth, fora = [];
    document.querySelectorAll("body *").forEach((e) => {
      const q = e.getBoundingClientRect(); if (!q.width || q.right <= W + 1) return;
      for (let s = e.parentElement; s; s = s.parentElement) { const o = getComputedStyle(s).overflowX; if (o !== "visible") return; }
      fora.push(`${e.tagName.toLowerCase()}.${(e.getAttribute("class") || "").split(" ")[0]} (até ${Math.round(q.right)}px)`);
    });
    return { larguraPagina: document.documentElement.scrollWidth, larguraTela: innerWidth, elementos: [...new Set(fora)].slice(0, 6) };
  });
  // vídeo logo ao abrir
  r.videos = await p.evaluate(() => [...document.querySelectorAll("video")].map((v) => ({
    src: (v.currentSrc || v.getAttribute("src") || v.dataset.v || "").split("/").pop(), tocando: !v.paused && v.readyState > 2,
    muted: v.muted, playsinline: v.hasAttribute("playsinline"), loop: v.loop, controlesNativos: v.controls,
  })));
  r.clsCarregar = await p.evaluate(() => +window.__cls.toFixed(3));
  // primeira dobra: botões principais visíveis sem rolar
  r.primeiraDobra = await p.evaluate(() => {
    const h = document.querySelector("h1"); if (!h) return { h1: false };
    const sec = h.closest("section,header,main") || h.parentElement;
    const bts = [...sec.querySelectorAll("a,button")].filter((a) => a.offsetParent && a.getBoundingClientRect().top > h.getBoundingClientRect().top);
    const cortados = bts.filter((a) => a.getBoundingClientRect().bottom > innerHeight + 1).map((a) => a.textContent.trim().slice(0, 30));
    return { h1: true, h1Visivel: h.getBoundingClientRect().bottom <= innerHeight, botoesAbaixoDaDobra: cortados };
  });
  // rola tudo e confere se algo ficou invisível (animação de entrada que não disparou) ou imagem quebrada
  await rolarTudo(p);
  // suspeitos depois da rolagem; cada um volta para o meio da tela e só conta se continuar invisível ali
  // (efeitos que somem de propósito ao rolar para longe, como o texto da abertura, não contam)
  r.invisiveis = await p.evaluate(async () => {
    const op = (e) => { let o = 1; for (let s = e; s && s.nodeType === 1; s = s.parentElement) { const cs = getComputedStyle(s); if (cs.display === "none" || cs.visibility === "hidden") return -1; o *= +cs.opacity; } return o; };
    // aba ou slide inativo: o ancestral escondido tem um irmão do mesmo tipo visível (escondido de propósito)
    const abaInativa = (e) => {
      for (let s = e; s && s !== document.body; s = s.parentElement) {
        if (+getComputedStyle(s).opacity >= 0.05) continue;
        const c1 = (x) => (x.getAttribute("class") || "").trim().split(/\s+/)[0];
        const irmaos = [...(s.parentElement?.children || [])].filter((x) => x !== s && x.tagName === s.tagName && c1(x) === c1(s));
        if (irmaos.some((x) => +getComputedStyle(x).opacity > 0.5)) return true;
      }
      return false;
    };
    const invisivel = (e) => { const cs = getComputedStyle(e); const o = op(e); return ((o >= 0 && o < 0.05) || (cs.clipPath && /inset\((100|9\d)%/.test(cs.clipPath))) && !abaInativa(e); };
    const suspeitos = [...document.querySelectorAll("h1,h2,h3,p,li,a,button,img,figure,dd,dt")].filter((e) => {
      if (e.closest("[hidden],[aria-hidden=true],dialog:not([open]),.sr-only,[inert]")) return false;
      const q = e.getBoundingClientRect(); if (!q.width || !q.height) return false;
      for (let s = e; s; s = s.parentElement) if (getComputedStyle(s).position === "fixed") return false;
      return invisivel(e);
    });
    const out = [];
    for (const e of suspeitos.slice(0, 25)) {
      // posição de layout (sem transform): efeitos de rolagem deslocam o elemento e enganariam o scrollIntoView
      // confere em mais de uma posição (sticky/pin também enganam o offsetTop); só conta se ficar invisível em todas
      let y = 0; for (let s = e; s; s = s.offsetParent) y += s.offsetTop;
      const r0 = e.getBoundingClientRect().top + scrollY;
      const posicoes = [...new Set([y, r0].flatMap((v) => [Math.max(0, v - innerHeight / 2), Math.max(0, v - innerHeight * 0.2)]).concat(0))];
      let visto = false;
      for (const pos of posicoes) { scrollTo(0, pos); await new Promise((r) => setTimeout(r, pos === 0 ? 2500 : 1000)); if (!invisivel(e)) { visto = true; break; } }
      if (!visto) out.push(`${e.tagName.toLowerCase()} "${(e.textContent || e.getAttribute("alt") || "").trim().slice(0, 40)}"`);
    }
    return [...new Set(out)].slice(0, 10);
  });
  r.imagensQuebradas = await p.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.currentSrc).map((i) => i.currentSrc.split("/").pop()).slice(0, 8));
  r.clsTotal = await p.evaluate(() => +window.__cls.toFixed(3));
  // cabeçalho fixo cobrindo o título ao navegar por âncora
  r.cabecalhoCobre = await p.evaluate(async () => {
    // links de seção; fica de fora o "Pular para o conteúdo", que aponta para a página inteira (<main> com o h1)
    const ids = [...new Set([...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href").slice(1))
      .filter((x) => { const el = x && document.getElementById(x); return el && el.tagName !== "MAIN" && !el.querySelector("h1") && el.tagName !== "BODY"; }))];
    const fixos = () => [...document.querySelectorAll("body *")].filter((e) => { const cs = getComputedStyle(e); if (!/fixed|sticky/.test(cs.position)) return false; const q = e.getBoundingClientRect(); return q.top < 40 && q.height > 30 && q.height < 220 && q.width > innerWidth * 0.5 && +cs.opacity > 0.1 && cs.visibility !== "hidden"; });
    const ruins = [];
    for (const id of ids.slice(0, 15)) {
      const alvo = document.getElementById(id); scrollTo(0, 0); await new Promise((r) => setTimeout(r, 120));
      alvo.scrollIntoView({ behavior: "instant" }); await new Promise((r) => setTimeout(r, 500));
      const t = (alvo.matches("h1,h2,h3") ? alvo : alvo.querySelector("h1,h2,h3")) || alvo; const tq = t.getBoundingClientRect();
      const baixo = Math.max(0, ...fixos().map((f) => f.getBoundingClientRect().bottom));
      if (tq.top < baixo - 2) ruins.push(`#${id} (título em ${Math.round(tq.top)}px, cabeçalho até ${Math.round(baixo)}px)`);
    }
    return ruins;
  });
  // alvos de toque pequenos (celular)
  if (opc.isMobile) r.toquePequeno = await p.evaluate(() => [...document.querySelectorAll("a[href],button,[role=button],summary,input,select")].filter((e) => {
    const q = e.getBoundingClientRect(); if (q.width <= 2 || q.height <= 2 || e.closest("[hidden],[aria-hidden=true]")) return false; // 1×1: escondido de propósito (sr-only, input personalizado)
    if (e.matches("input") && e.labels?.length && [...e.labels].some((l) => { const lq = l.getBoundingClientRect(); return lq.width >= 32 && lq.height >= 32; })) return false; // o rótulo é a área de toque
    const cs = getComputedStyle(e); if (cs.visibility === "hidden" || +cs.opacity < 0.1) return false;
    const inline = cs.display === "inline" && e.closest("p,li,figcaption,dd");
    return !inline && (q.width < 32 || q.height < 32);
  }).map((e) => `${e.tagName.toLowerCase()} "${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 25)}" ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`).slice(0, 8));
  await ctx.close();
  return r;
}

// vídeo nas três situações que travam no celular: normal, "Reduzir movimento" e autoplay bloqueado (Modo de Pouca Energia)
async function auditarVideo(b, url) {
  const res = {};
  for (const [caso, extra] of [["reduzir movimento", { reducedMotion: "reduce" }], ["pouca energia (autoplay bloqueado)", { bloqueio: true }]]) {
    const ctx = await b.newContext({ ...devices["iPhone 13"], deviceScaleFactor: 1, reducedMotion: extra.reducedMotion || "no-preference" });
    if (extra.bloqueio) await ctx.addInitScript(() => { const o = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { return navigator.userActivation.hasBeenActive ? o.call(this) : Promise.reject(new DOMException("bloqueado", "NotAllowedError")); }; });
    const p = await ctx.newPage(); await p.goto(url, { waitUntil: "networkidle", timeout: 60000 }); await pausa(1800);
    const tem = await p.evaluate(() => document.querySelectorAll("video").length);
    if (!tem) { await ctx.close(); return null; }
    let estado = await p.evaluate(() => [...document.querySelectorAll("video")].map((v) => !v.paused));
    if (extra.bloqueio) { await p.touchscreen.tap(200, 300); await pausa(1500); estado = await p.evaluate(() => [...document.querySelectorAll("video")].map((v) => !v.paused)); }
    res[caso] = estado.every(Boolean) ? "toca" : "NÃO toca" + (extra.bloqueio ? " nem depois do 1º toque" : "");
    // loop: pula para o fim e confere se volta
    const loop = await p.evaluate(async () => { const v = document.querySelector("video"); if (v.paused || !v.duration) return null; v.currentTime = v.duration - 0.2; await new Promise((r) => setTimeout(r, 1200)); return !v.paused && v.currentTime < 2; });
    if (loop !== null) res["loop"] = loop ? "volta ao início" : "PARA no fim";
    await ctx.close();
  }
  return res;
}

// metadados, links e servidor (sem navegador)
async function auditarHtml(b, url) {
  const ctx = await b.newContext(); const p = await ctx.newPage(); await p.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  const d = await p.evaluate(() => {
    const m = (s) => document.querySelector(s)?.getAttribute("content") || document.querySelector(s)?.getAttribute("href") || null;
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent).join(" ");
    const ids = new Set([...document.querySelectorAll("[id]")].map((e) => e.id));
    return {
      titulo: document.title, lang: document.documentElement.lang, descricao: m('meta[name="description"]'), viewport: m('meta[name="viewport"]'),
      canonical: m('link[rel="canonical"]'), ogTitulo: m('meta[property="og:title"]'), ogDescricao: m('meta[property="og:description"]'),
      ogUrl: m('meta[property="og:url"]'), ogImagem: m('meta[property="og:image"]'), appleIcon: m('link[rel="apple-touch-icon"]'), favicon: m('link[rel~="icon"]'),
      themeColor: m('meta[name="theme-color"]'), robots: m('meta[name="robots"]'),
      urlsNoLd: [...ld.matchAll(/https?:\/\/[^"\s]+/g)].map((x) => x[0]),
      // "#/rota" é rota de página única (hash router), não âncora
      ancorasQuebradas: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href").slice(1)).filter((x) => x && !x.startsWith("/") && !ids.has(x)),
      ariaQuebrado: [...document.querySelectorAll("[aria-controls]")].map((e) => e.getAttribute("aria-controls")).filter((x) => !ids.has(x)),
      idsDuplicados: [...ids].filter((i) => document.querySelectorAll("#" + CSS.escape(i)).length > 1),
      links: [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.getAttribute("href"), blank: a.target === "_blank", rel: a.rel, texto: a.textContent.trim().slice(0, 30) })),
      imgSemAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => i.src.split("/").pop()).slice(0, 8),
      h1: document.querySelectorAll("h1").length,
      videos: [...document.querySelectorAll("video")].map((v) => [v.currentSrc, v.getAttribute("src"), v.dataset.v, v.dataset.m, v.dataset.h, ...[...v.querySelectorAll("source")].map((s) => s.src)].filter(Boolean)).flat(),
    };
  });
  await ctx.close();
  const host = new URL(url).host;
  const bloqueios = [], avisos = [];
  for (const [k, v] of [["canonical", d.canonical], ["og:url", d.ogUrl]]) if (v && new URL(v, url).host !== host) bloqueios.push(`${k} aponta para outro domínio: ${v}`);
  const ldFora = [...new Set(d.urlsNoLd.filter((u) => DOMINIOS_SUSPEITOS.test(u)))]; if (ldFora.length) bloqueios.push(`dados estruturados (JSON-LD) com domínio de rascunho: ${ldFora.slice(0, 3).join(", ")}`);
  if (!d.ogImagem) bloqueios.push("sem og:image: o link chega sem foto no WhatsApp/Instagram");
  else { const r = await fetch(new URL(d.ogImagem, url)).catch(() => null); if (!r || !r.ok) bloqueios.push(`og:image não abre (${r?.status}): ${d.ogImagem}`); }
  if (!d.ogTitulo || !d.ogDescricao) avisos.push("falta og:title ou og:description");
  if (!d.descricao) avisos.push("falta meta description");
  if (!d.lang) avisos.push("falta lang no <html>");
  if (!d.viewport || !/width=device-width/.test(d.viewport)) bloqueios.push("viewport do celular ausente ou errado");
  if (!d.appleIcon) avisos.push("sem apple-touch-icon (ícone ao salvar na tela inicial do iPhone)");
  if (!d.themeColor) avisos.push("sem theme-color (cor da barra do navegador no celular)");
  if (d.h1 !== 1) avisos.push(`${d.h1} títulos h1 na página (o ideal é 1)`);
  if (d.ancorasQuebradas.length) bloqueios.push(`links internos sem destino: #${[...new Set(d.ancorasQuebradas)].join(", #")}`);
  if (d.ariaQuebrado.length) avisos.push(`aria-controls sem alvo: ${d.ariaQuebrado.join(", ")}`);
  if (d.idsDuplicados.length) avisos.push(`ids repetidos: ${d.idsDuplicados.join(", ")}`);
  if (d.imgSemAlt.length) avisos.push(`imagens sem alt: ${d.imgSemAlt.join(", ")}`);
  const fora = [...new Set(d.links.filter((l) => DOMINIOS_SUSPEITOS.test(l.href)).map((l) => l.href))]; if (fora.length) bloqueios.push(`links para endereço de rascunho: ${fora.slice(0, 4).join(", ")}`);
  const tel = [...new Set(d.links.filter((l) => /^tel:/.test(l.href) && !/^tel:\+/.test(l.href)).map((l) => l.href))]; if (tel.length) avisos.push(`telefone sem +55 (pode discar errado): ${tel.join(", ")}`);
  const semRel = d.links.filter((l) => l.blank && !/noopener|noreferrer/.test(l.rel)); if (semRel.length) avisos.push(`${semRel.length} link(s) em nova aba sem rel="noopener"`);
  const vazios = d.links.filter((l) => l.href === "#" || l.href === "" || /^javascript:/.test(l.href)); if (vazios.length) avisos.push(`${vazios.length} link(s) vazios (href="#"): ${vazios.map((l) => l.texto).slice(0, 4).join(", ")}`);
  const wa = [...new Set(d.links.filter((l) => /wa\.me|whatsapp/.test(l.href)).map((l) => (l.href.match(/(?:wa\.me\/|phone=)(\d+)/) || [])[1]).filter(Boolean))];
  // servidor: vídeos precisam responder Range com 206 (senão o iPhone não toca)
  const range = [];
  for (const v of [...new Set(d.videos)].slice(0, 4)) {
    const r = await fetch(new URL(v, url), { headers: { Range: "bytes=0-1" } }).catch(() => null);
    if (!r) range.push(`${v.split("/").pop()}: não abriu`); else if (r.status !== 206) bloqueios.push(`vídeo ${v.split("/").pop()} responde ${r.status} a Range (o iPhone exige 206)`);
    else range.push(`${v.split("/").pop()}: 206 ok`);
  }
  return { meta: { titulo: d.titulo, canonical: d.canonical, ogImagem: d.ogImagem, robots: d.robots, whatsapp: wa }, bloqueios, avisos, range };
}

// CHROME_PATH aponta para um Chromium já instalado quando a versão do Playwright do projeto não tem navegador baixado.
const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
mkdirSync(saida, { recursive: true });
const resumo = [];
for (const url of urls) {
  const nome = nomeDe(url), pasta = join(saida, "capturas"); mkdirSync(pasta, { recursive: true });
  console.log(`\n▶ ${url}`);
  const html = await auditarHtml(b, url);
  const aparelhos = [];
  for (const [n, o] of APARELHOS) { process.stdout.write(`  ${n}…`); aparelhos.push(await auditarAparelho(b, url, n, o, pasta)); console.log(" ok"); }
  const video = await auditarVideo(b, url);
  const bloq = [...html.bloqueios], avis = [...html.avisos];
  for (const a of aparelhos) {
    const t = `[${a.aparelho}]`;
    if (a.erros.length) bloq.push(`${t} erros: ${[...new Set(a.erros)].slice(0, 4).join(" | ")}`);
    if (a.estouro.larguraPagina > a.estouro.larguraTela) bloq.push(`${t} página mais larga que a tela (${a.estouro.larguraPagina}/${a.estouro.larguraTela}px): ${a.estouro.elementos.join(", ")}`);
    else if (a.estouro.elementos.length) avis.push(`${t} elementos passam da tela (escondidos pelo overflow): ${a.estouro.elementos.join(", ")}`);
    if (a.invisiveis.length) bloq.push(`${t} conteúdo que ficou invisível depois de rolar: ${a.invisiveis.join(", ")}`);
    if (a.imagensQuebradas.length) bloq.push(`${t} imagens quebradas: ${a.imagensQuebradas.join(", ")}`);
    if (a.cabecalhoCobre.length) bloq.push(`${t} cabeçalho cobre o título ao navegar: ${a.cabecalhoCobre.join("; ")}`);
    if (a.clsTotal > 0.1) bloq.push(`${t} página pula durante o carregamento (CLS ${a.clsTotal})`); else if (a.clsTotal > 0.05) avis.push(`${t} CLS ${a.clsTotal}`);
    if (a.primeiraDobra.h1 === false) avis.push(`${t} sem h1`);
    else if (a.primeiraDobra.botoesAbaixoDaDobra?.length && !/deitado/.test(a.aparelho)) avis.push(`${t} botões da abertura abaixo da dobra: ${a.primeiraDobra.botoesAbaixoDaDobra.join(", ")}`);
    for (const v of a.videos) {
      if (!v.tocando) bloq.push(`${t} vídeo ${v.src || "(sem src)"} não está tocando ao abrir`);
      if (!v.muted || !v.playsinline) bloq.push(`${t} vídeo sem muted/playsinline (o iPhone não faz autoplay)`);
      if (v.controlesNativos) avis.push(`${t} vídeo com controles nativos aparecendo`);
    }
    if (a.toquePequeno?.length) avis.push(`${t} alvos de toque menores que 32px: ${a.toquePequeno.join(", ")}`);
  }
  if (video) for (const [k, v] of Object.entries(video)) if (/NÃO|PARA/.test(v)) bloq.push(`vídeo com ${k}: ${v}`);
  const r = { url, data: new Date().toISOString(), meta: html.meta, range: html.range, video, bloqueios: [...new Set(bloq)], avisos: [...new Set(avis)], aparelhos };
  writeFileSync(join(saida, `${nome}.json`), JSON.stringify(r, null, 2));
  const md = [`# Pente fino — ${url}`, "", `Data: ${r.data.slice(0, 16).replace("T", " ")} UTC · aparelhos: ${APARELHOS.map((a) => a[0]).join(", ")}`, "",
    `## Bloqueios (corrigir antes de mandar) — ${r.bloqueios.length}`, ...(r.bloqueios.length ? r.bloqueios.map((x) => `- [ ] ${x}`) : ["- nenhum"]), "",
    `## Avisos (olhar) — ${r.avisos.length}`, ...(r.avisos.length ? r.avisos.map((x) => `- [ ] ${x}`) : ["- nenhum"]), "",
    "## Vídeo", video ? Object.entries(video).map(([k, v]) => `- ${k}: ${v}`).join("\n") + (r.range.length ? "\n- servidor (Range): " + r.range.join(" · ") : "") : "- sem vídeo", "",
    "## Metadados", `- título: ${r.meta.titulo}`, `- canonical: ${r.meta.canonical}`, `- og:image: ${r.meta.ogImagem || "—"}`, `- robots: ${r.meta.robots || "—"}`, `- WhatsApp nos botões: ${r.meta.whatsapp.join(", ") || "—"}`].join("\n");
  writeFileSync(join(saida, `${nome}.md`), md + "\n");
  resumo.push({ url, bloqueios: r.bloqueios.length, avisos: r.avisos.length });
  console.log(`  bloqueios: ${r.bloqueios.length} · avisos: ${r.avisos.length} → ${join(saida, nome + ".md")}`);
}
await b.close();
console.log("\nResumo:"); for (const s of resumo) console.log(`  ${s.bloqueios ? "✗" : "✓"} ${s.url} — ${s.bloqueios} bloqueio(s), ${s.avisos} aviso(s)`);
process.exit(resumo.some((s) => s.bloqueios) ? 1 : 0);
