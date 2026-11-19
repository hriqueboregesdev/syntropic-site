// Serve a pasta out/ como o site publicado: passa cada pedido pelo Worker (worker/index.js) e imita os arquivos
// estáticos do Cloudflare (html_handling "auto-trailing-slash" + not_found_handling "404-page").
// Uso: npm run build && npm run preview   (ou: node --import ./scripts/stub-cloudflare.mjs scripts/servir-out.mjs [porta]; padrão 3101)
// O --import troca o módulo "cloudflare:email" (que só existe na Cloudflare) por um falso, para o Worker abrir no Node.
import { createServer } from "node:http";
import { existsSync, statSync, readFileSync } from "node:fs";
import { join, extname, normalize } from "node:path";
import worker from "../worker/index.js";

const DIR = "out", PORTA = Number(process.argv[2] ?? 3101), ORIGEM = "https://syntropicstudio.com.br";
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".ttf": "font/ttf", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml" };
const arquivo = (p) => existsSync(p) && statSync(p).isFile();

/** Equivalente local do binding ASSETS. */
const ASSETS = {
  async fetch(request) {
    const u = new URL(request.url), p = decodeURIComponent(u.pathname), f = join(DIR, normalize(p));
    const entrega = (caminho, status = 200) => new Response(readFileSync(caminho), { status, headers: { "Content-Type": TIPOS[extname(caminho)] ?? "application/octet-stream" } });
    const redireciona = (para) => new Response(null, { status: 307, headers: { Location: para + u.search } });
    if (p.endsWith("/index.html")) return redireciona(p.slice(0, -10));
    if (p.endsWith(".html") && arquivo(f)) return redireciona(p.slice(0, -5));
    if (p === "/") return entrega(join(DIR, "index.html"));
    if (p.endsWith("/")) {
      if (arquivo(join(f, "index.html"))) return entrega(join(f, "index.html"));
      if (arquivo(f.replace(/[\\/]$/, "") + ".html")) return redireciona(p.slice(0, -1));
    } else {
      if (arquivo(f)) return entrega(f);
      if (arquivo(f + ".html")) return entrega(f + ".html");
      if (arquivo(join(f, "index.html"))) return redireciona(p + "/");
    }
    return entrega(join(DIR, "404.html"), 404);
  },
};

createServer(async (req, res) => {
  try {
    const r = await worker.fetch(new Request(ORIGEM + req.url, { method: req.method }), { ASSETS });
    const h = Object.fromEntries(r.headers);
    delete h["strict-transport-security"]; // local é http
    if (h["content-security-policy"]) h["content-security-policy"] = h["content-security-policy"].replace("; upgrade-insecure-requests", "");
    res.writeHead(r.status, h);
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) { res.writeHead(500); res.end(String(e)); }
}).listen(PORTA, () => console.log(`site publicado (simulado) em http://localhost:${PORTA}`));
