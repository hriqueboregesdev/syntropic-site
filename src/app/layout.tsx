import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./v6-tema.css";
import "./v6-home-discord.css"; /* 18/11/2026, publicado em 19/11/2026: ideias tiradas do site da Discord */
import "./v6-servicos-nitro.css"; /* 18/11/2026, publicado em 19/11/2026: página de Serviço no jeito da página Nitro */
import "./v6-modelos-nitro.css"; /* 18/11/2026, publicado em 19/11/2026: aba Modelos no mesmo jeito */
import "./v6-como-funciona.css"; /* 18/11/2026, publicado em 19/11/2026: Como funciona refeita na linguagem do site novo */
import "./v6-sobre.css"; /* 19/11/2026, publicado em 19/11/2026: aba Sobre refeita (página clara) */
import "./v6-contato.css"; /* 19/11/2026, publicado em 19/11/2026: aba Contato refeita (a página é a conversa) */
import "./v6-documentos.css"; /* 19/11/2026: páginas de documento e 404 no visual novo */
import { ViewTransition } from "react";
import { CONFIG } from "@/lib/briefing/core.js";
import { MedirCliques } from "@/components/sites/syntropic/medir-cliques";

export const metadata: Metadata = {
  metadataBase: new URL("https://syntropicstudio.com.br"),
  openGraph: { type: "website", locale: "pt_BR", siteName: "Syntropic Studio", url: "./" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
  // Título padrão; as páginas têm o seu próprio ("Serviço e preços · Syntropic Studio"). O início é definido em src/app/page.tsx.
  title: "Syntropic Studio",
  // Ícone da marca v6 (selo B-6, 17/11/2026): SVG para navegadores atuais, ICO (16/32/48) para os demais. Arquivos em public/.
  // ?v=6 no endereço: navegadores guardam o ícone antigo (laranja) por muito tempo; o endereço novo força buscar o selo azul.
  icons: {
    icon: [{ url: "/favicon.ico?v=6", sizes: "16x16 32x32 48x48", type: "image/x-icon" }, { url: "/favicon.svg?v=6", type: "image/svg+xml" }, { url: "/android-192.png?v=6", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png?v=6", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest?v=6",
  keywords: ["criação de sites", "site profissional para empresas", "Perfil da Empresa no Google", "Google Meu Negócio", "configuração do WhatsApp Business", "catálogo no WhatsApp", "startup de tecnologia e inovação", "Passos MG"],
  description:
    "Site completo, Perfil no Google e WhatsApp Business para a sua empresa ser encontrada e chamada. Valor fechado, tudo no seu nome, para todo o Brasil.",
};

/** Dados estruturados para buscadores (schema.org). Só fatos públicos já no site. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Syntropic Studio",
  url: "https://syntropicstudio.com.br",
  logo: "https://syntropicstudio.com.br/logo-syntropic.png",
  image: "https://syntropicstudio.com.br/logo-syntropic.png",
  description: "Startup brasileira de tecnologia e inovação. Site completo, Perfil no Google e WhatsApp Business para a sua empresa ser encontrada e chamada. Valor fechado, tudo no seu nome, para todo o Brasil.",
  areaServed: "BR",
  address: { "@type": "PostalAddress", addressLocality: "Passos", addressRegion: "MG", addressCountry: "BR" },
  telephone: "+55-35-98403-8390",
  email: "contato@syntropicstudio.com.br",
  sameAs: ["https://instagram.com/syntropicstudio", "https://www.tiktok.com/@syntropic.studio"],
  knowsLanguage: ["pt-BR", "en", "es"],
  slogan: "Ordem que cresce.",
  knowsAbout: ["Criação de sites", "Perfil da Empresa no Google", "WhatsApp Business", "Otimização para buscadores", "Busca com inteligência artificial"],
  /* serviços e preços do site (os mesmos de src/lib/briefing/core.js) */
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Serviços",
    itemListElement: [
      ...Object.values(CONFIG.servicos).map((s) => ({ "@type": "Offer", price: s.valor, priceCurrency: "BRL", itemOffered: { "@type": "Service", name: s.nome, areaServed: "BR" } })),
      ...Object.values(CONFIG.pacotes).map((p) => ({ "@type": "Offer", price: p.valor, priceCurrency: "BRL", itemOffered: { "@type": "Service", name: `Pacote ${p.nome}`, areaServed: "BR" } })),
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className="h-full antialiased"
    >
      <head><link rel="preload" href="/fonts/v6/archivo-vf.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/v6/figtree-vf.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body className="min-h-full">
        {/* Sem JavaScript: as entradas ligadas à rolagem ficam desligadas e o conteúdo aparece direto. Com JavaScript nada muda. */}
        <noscript><style>{`.s-peca, .s-palco-texto, .s-revela, main .a-card, .s-pergunta { animation: none !important; }`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([dadosEstruturados, { "@context": "https://schema.org", "@type": "WebSite", name: "Syntropic Studio", url: "https://syntropicstudio.com.br" }]) }} />
        <ViewTransition default="s-pagina"><div>{children}</div></ViewTransition>
        <MedirCliques />
      </body>
    </html>
  );
}

// cor da barra do navegador no celular nas páginas escuras (Contato, documentos, briefing, Sobre); as páginas azuis definem a sua
export const viewport: Viewport = { themeColor: "#111214" };
