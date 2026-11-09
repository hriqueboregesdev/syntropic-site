// Porta de entrada do site: força HTTPS e o domínio sem www (301), depois entrega os arquivos estáticos de out/.
const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:" || url.hostname === "www.syntropicstudio.com.br") {
      url.protocol = "https:";
      url.hostname = "syntropicstudio.com.br";
      return Response.redirect(url.toString(), 301);
    }
    const res = await env.ASSETS.fetch(request);
    const h = new Headers(res.headers);
    const caminho = url.pathname;
    if (res.ok && (caminho.startsWith("/_next/static/") || caminho.startsWith("/fonts/"))) h.set("Cache-Control", "public, max-age=31536000, immutable");
    else if (res.ok && (caminho.startsWith("/syntropic/") || caminho.startsWith("/modelos-demo/") && /\.(webp|jpe?g|png|woff2)$/.test(caminho))) h.set("Cache-Control", "public, max-age=2592000, stale-while-revalidate=86400");
    h.set("Strict-Transport-Security", "max-age=31536000");
    h.set("X-Content-Type-Options", "nosniff");
    h.set("Referrer-Policy", "strict-origin-when-cross-origin");
    h.set("X-Frame-Options", "SAMEORIGIN");
    h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  },
};

export default worker;
