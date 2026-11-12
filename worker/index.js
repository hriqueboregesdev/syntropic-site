// Porta de entrada do site: força HTTPS e o domínio sem www (301), depois entrega os arquivos estáticos de out/.
// /api/briefing/* é a API do briefing e do contrato (worker/briefing.js).
import { briefingApi } from "./briefing.js";

// Contato de segurança (RFC 9116). A data de validade precisa ser renovada uma vez por ano.
const SECURITY_TXT = `Contact: mailto:contato@syntropicstudio.com.br
Expires: 2027-11-10T00:00:00.000Z
Preferred-Languages: pt-BR, en, es
Canonical: https://syntropicstudio.com.br/.well-known/security.txt
Policy: https://syntropicstudio.com.br/seguranca
`;

// Política de conteúdo: tudo vem do próprio domínio. 'unsafe-inline' fica porque o Next.js exportado
// e os modelos em /modelos-demo usam <script> e <style> embutidos na página.
const CSP = [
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
  "upgrade-insecure-requests",
].join("; ");

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.protocol === "http:" || url.hostname === "www.syntropicstudio.com.br") {
      url.protocol = "https:";
      url.hostname = "syntropicstudio.com.br";
      return Response.redirect(url.toString(), 301);
    }
    const caminho = url.pathname;
    if (caminho.startsWith("/api/briefing/")) return briefingApi(request, env, ctx);
    if (caminho === "/.well-known/security.txt") return new Response(SECURITY_TXT, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" } });
    const res = await env.ASSETS.fetch(request);
    const h = new Headers(res.headers);
    if (res.ok && (caminho.startsWith("/_next/static/") || caminho.startsWith("/fonts/"))) h.set("Cache-Control", "public, max-age=31536000, immutable");
    else if (res.ok && (caminho.startsWith("/syntropic/") || caminho.startsWith("/modelos-demo/") && /\.(webp|jpe?g|png|woff2)$/.test(caminho))) h.set("Cache-Control", "public, max-age=2592000, stale-while-revalidate=86400");
    h.set("Strict-Transport-Security", "max-age=31536000");
    h.set("X-Content-Type-Options", "nosniff");
    h.set("Referrer-Policy", "strict-origin-when-cross-origin");
    h.set("X-Frame-Options", "SAMEORIGIN");
    h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    h.set("Content-Security-Policy", CSP);
    // A hospedagem ajusta a barra final (/contato/ -> /contato) com 307 (temporário); o destino é fixo, então vai como 308 (permanente).
    if (res.status === 307) return new Response(null, { status: 308, headers: h });
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  },
};

export default worker;
