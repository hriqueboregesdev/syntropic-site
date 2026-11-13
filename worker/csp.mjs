// A política padrão permanece restrita ao domínio do site. A exceção abaixo atende
// somente o HTML do Vira Folha, que preserva as URLs de mídia do briefing.
const DIRETIVAS_BASE = [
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
];

const CSP_BASE = DIRETIVAS_BASE.join("; ");
const ACRESCIMOS_VIRA_FOLHA = {
  "script-src": "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
  "img-src": "https://images.higgs.ai",
  "font-src": "https://fonts.gstatic.com/s/figtree/v9/_Xms-HUzqDCFdgfMm4S9DQ.woff2",
  "connect-src": "https://images.higgs.ai https://d8j0ntlcm91z4.cloudfront.net",
};
const CSP_VIRA_FOLHA = [
  ...DIRETIVAS_BASE.map((diretiva) => {
    const origem = ACRESCIMOS_VIRA_FOLHA[diretiva.split(" ")[0]];
    return origem ? `${diretiva} ${origem}` : diretiva;
  }),
  "media-src 'self' https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/",
].join("; ");

const PAGINAS_VIRA_FOLHA = new Set([
  "/modelos-demo/vira-folha",
  "/modelos-demo/vira-folha/",
  "/modelos-demo/vira-folha/index.html",
]);

export function politicaDeConteudo(caminho) {
  return PAGINAS_VIRA_FOLHA.has(caminho) ? CSP_VIRA_FOLHA : CSP_BASE;
}
