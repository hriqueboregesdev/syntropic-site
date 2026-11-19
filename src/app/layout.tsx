import type { Metadata } from "next";
import "./globals.css";
import "./v6-tema.css";
import "./v6-teste-discord.css"; /* TESTE 18/11/2026: ideias tiradas do site da Discord, a aprovar */
import "./v6-servicos-nitro.css"; /* TESTE 18/11/2026: página de Serviço no jeito da página Nitro, a aprovar */
import "./v6-modelos-nitro.css"; /* TESTE 18/11/2026: aba Modelos no mesmo jeito, a aprovar */
import "./v6-como-funciona.css"; /* TESTE 18/11/2026: Como funciona refeita na linguagem do site novo, a aprovar */
import "./v6-sobre.css"; /* TESTE 19/11/2026: aba Sobre refeita (página clara), a aprovar */
import "./v6-contato.css"; /* TESTE 19/11/2026: aba Contato refeita (a página é a conversa), a aprovar */
import "./v6-documentos.css"; /* 19/11/2026: páginas de documento e 404 no visual novo */
import { ViewTransition } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://syntropicstudio.com.br"),
  openGraph: { type: "website", locale: "pt_BR", siteName: "Syntropic Studio", url: "./" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
  title: "Syntropic Studio",
  // Ícone da marca v6 (selo B-6, 17/11/2026): SVG para navegadores atuais, ICO (16/32/48/64) para os demais. Arquivos em public/.
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" }, { url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  keywords: ["startup de tecnologia e inovação", "criação de sites", "criação de site profissional", "site completo para empresas", "Perfil da Empresa no Google", "configuração do WhatsApp Business", "integração com WhatsApp", "Passos MG"],
  description:
    "Startup brasileira de tecnologia e inovação que constrói o produto inteiro: estratégia, marca, interface e código.",
};

/** Dados estruturados para buscadores (schema.org). Só fatos públicos já no site. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Syntropic Studio",
  url: "https://syntropicstudio.com.br",
  logo: "https://syntropicstudio.com.br/logo-syntropic.png",
  image: "https://syntropicstudio.com.br/logo-syntropic.png",
  description: "Startup brasileira de tecnologia e inovação que constrói o produto inteiro: estratégia, marca, interface e código.",
  areaServed: "BR",
  telephone: "+55-35-98403-8390",
  email: "contato@syntropicstudio.com.br",
  sameAs: ["https://instagram.com/syntropicstudio", "https://www.tiktok.com/@syntropic.studio"],
  knowsLanguage: ["pt-BR", "en", "es"],
  slogan: "Ordem que cresce.",
  knowsAbout: ["Criação de sites", "Lojas virtuais", "Sistemas sob medida", "Desenvolvimento de SaaS", "CRM personalizado", "Identidade visual", "Design de produto", "Integração com WhatsApp e pagamentos", "Otimização para buscadores"],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Serviços", itemListElement: ["Criação de sites e lojas virtuais", "Sistemas e portais sob medida", "SaaS e CRM", "Identidade visual e posicionamento", "Integrações"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "BR" } })) },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className="h-full antialiased"
    >
      <head><link rel="preload" href="/fonts/v6/archivo-vf.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/v6/figtree-vf.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><meta name="theme-color" content="#000000" /></head>
      <body className="min-h-full">
        {/* Sem JavaScript: as entradas ligadas à rolagem ficam desligadas e o conteúdo aparece direto. Com JavaScript nada muda. */}
        <noscript><style>{`.s-peca, .s-palco-texto, .s-revela, main .a-card, .s-pergunta { animation: none !important; }`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([dadosEstruturados, { "@context": "https://schema.org", "@type": "WebSite", name: "Syntropic Studio", url: "https://syntropicstudio.com.br" }]) }} />
        <ViewTransition default="s-pagina"><div>{children}</div></ViewTransition>
      </body>
    </html>
  );
}
