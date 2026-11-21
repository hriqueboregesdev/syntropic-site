// Porta de entrada do site: força HTTPS e o domínio sem www (301), depois entrega os arquivos estáticos de out/.
// /api/briefing/* é a API do briefing e do contrato (worker/briefing.js).
import { briefingApi } from "./briefing.js";
import { politicaDeConteudo } from "./csp.mjs";
import { comRange } from "./range.mjs";
import { registrarEvento, lerMetricas } from "./eventos.js";

// Contato de segurança (RFC 9116). A data de validade precisa ser renovada uma vez por ano.
const SECURITY_TXT = `Contact: mailto:contato@syntropicstudio.com.br
Expires: 2027-11-10T00:00:00.000Z
Preferred-Languages: pt-BR, en, es
Canonical: https://syntropicstudio.com.br/.well-known/security.txt
Policy: https://syntropicstudio.com.br/seguranca
`;

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.protocol === "http:" || url.hostname === "www.syntropicstudio.com.br") {
      url.protocol = "https:";
      url.hostname = "syntropicstudio.com.br";
      return Response.redirect(url.toString(), 301);
    }
    const caminho = url.pathname;
    // Páginas apagadas (19/11/2026): quem tiver o link antigo vai para a página que a substitui.
    if (caminho === "/negocios-locais" || caminho === "/negocios-locais/") return Response.redirect(`${url.origin}/servicos`, 301);
    if (caminho === "/api/evento" && request.method === "POST") {
      if (env.PREVIEW_MODE === "true") return new Response(null, { status: 204 });
      return registrarEvento(request, env);
    }
    if (caminho === "/api/metricas" && request.method === "GET") return lerMetricas(url, env);
    if (caminho.startsWith("/api/briefing/")) {
      if (env.PREVIEW_MODE === "true") {
        return Response.json({ ok: false, erro: "Este formulário está disponível apenas no site oficial." }, {
          status: 503, headers: { "Cache-Control": "no-store" },
        });
      }
      return briefingApi(request, env, ctx);
    }
    if (caminho === "/.well-known/security.txt") return new Response(SECURITY_TXT, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" } });
    // Vídeos respondem a Range (206): sem isso o Safari do iPhone não toca o vídeo dos modelos.
    const res = await comRange(request, await env.ASSETS.fetch(request), caminho);
    const h = new Headers(res.headers);
    if (res.ok && (caminho.startsWith("/_next/static/") || caminho.startsWith("/fonts/"))) h.set("Cache-Control", "public, max-age=31536000, immutable");
    else if (res.ok && (caminho.startsWith("/syntropic/") || caminho.startsWith("/modelos-demo/") && /\.(webp|jpe?g|png|woff2|mp4)$/.test(caminho))) h.set("Cache-Control", "public, max-age=2592000, stale-while-revalidate=86400");
    h.set("Strict-Transport-Security", "max-age=31536000");
    h.set("X-Content-Type-Options", "nosniff");
    h.set("Referrer-Policy", "strict-origin-when-cross-origin");
    h.set("X-Frame-Options", "SAMEORIGIN");
    h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    h.set("Content-Security-Policy", politicaDeConteudo(caminho));
    // A hospedagem ajusta a barra final (/contato/ -> /contato) com 307 (temporário); o destino é fixo, então vai como 308 (permanente).
    if (res.status === 307) return new Response(null, { status: 308, headers: h });
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  },
};

export default worker;
