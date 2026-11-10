import type { Metadata } from "next";
import "./globals.css";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://syntropicstudio.com.br"),
  openGraph: { type: "website", locale: "pt_BR", siteName: "Syntropic Studio", url: "./" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
  title: "Syntropic Studio · Estúdio de design e tecnologia",
  // Ícone oficial da marca v4 (Selo): SVG para navegadores atuais, ICO (16/32/48/64) para os demais. Arquivos em public/.
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" }, { url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  keywords: ["estúdio de design e tecnologia", "criação de sites", "criação de site profissional", "loja virtual", "desenvolvimento de sistemas sob medida", "software sob medida", "desenvolvimento de SaaS", "CRM personalizado", "identidade visual", "branding", "integração com WhatsApp", "agência digital Brasil"],
  description:
    "Estúdio brasileiro de design e tecnologia que constrói o produto inteiro: estratégia, marca, interface e código.",
};

/** Dados estruturados para buscadores (schema.org). Só fatos públicos já no site. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Syntropic Studio",
  url: "https://syntropicstudio.com.br",
  logo: "https://syntropicstudio.com.br/logo-syntropic.png",
  image: "https://syntropicstudio.com.br/logo-syntropic.png",
  description: "Estúdio brasileiro de design e tecnologia que constrói o produto inteiro: estratégia, marca, interface e código.",
  areaServed: "BR",
  telephone: "+55-35-98403-8390",
  email: "contato@syntropicstudio.com.br",
  sameAs: ["https://instagram.com/syntropicstudio", "https://www.tiktok.com/@syntropic.studio"],
  knowsLanguage: ["pt-BR", "en", "es"],
  slogan: "Damos ordem ao que é complexo.",
  knowsAbout: ["Criação de sites", "Lojas virtuais", "Sistemas sob medida", "Desenvolvimento de SaaS", "CRM personalizado", "Identidade visual", "Design de produto", "Integração com WhatsApp e pagamentos", "Otimização para buscadores"],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Serviços", itemListElement: ["Criação de sites e lojas virtuais", "Sistemas e portais sob medida", "SaaS e CRM", "Identidade visual e posicionamento", "Integrações"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "BR" } })) },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className="h-full antialiased"
    >
      <head><link rel="preload" href="/fonts/syntropic/sora-syntropic-800.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/syntropic/v5-editorial/newsreader-latin-opsz-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /><link rel="preload" href="/fonts/syntropic/v5-editorial/instrument-sans-latin-wdth-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body className="min-h-full">
        {/* Sem JavaScript: as entradas ligadas à rolagem ficam desligadas e o conteúdo aparece direto. Com JavaScript nada muda. */}
        <noscript><style>{`.s-peca, .s-palco-texto, .s-revela, main .a-card, .s-pergunta { animation: none !important; }`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([dadosEstruturados, { "@context": "https://schema.org", "@type": "WebSite", name: "Syntropic Studio", url: "https://syntropicstudio.com.br" }]) }} />
        <ViewTransition default="s-pagina"><div>{children}</div></ViewTransition>
      </body>
    </html>
  );
}
