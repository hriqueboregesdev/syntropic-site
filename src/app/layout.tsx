import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AberturaMarca } from "@/components/sites/syntropic/abertura-marca";

const syntropicDisplay = localFont({
  src: "../../public/fonts/syntropic/sora-syntropic-800.woff2",
  weight: "800",
  display: "swap",
  variable: "--syntropic-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://syntropicstudio.com.br"),
  openGraph: { type: "website", locale: "pt_BR", siteName: "Syntropic Studio", url: "./" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
  title: "Syntropic Studio · Design e tecnologia com propósito",
  description:
    "Estúdio brasileiro de design e tecnologia que constrói o produto inteiro: estratégia, marca, interface e código.",
};

/** Dados estruturados para buscadores (schema.org). Só fatos públicos já no site. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Syntropic Studio",
  url: "https://syntropicstudio.com.br",
  description: "Estúdio brasileiro de design e tecnologia que constrói o produto inteiro: estratégia, marca, interface e código.",
  founder: { "@type": "Person", name: "Henrique Borges" },
  areaServed: "BR",
  telephone: "+55-35-98403-8390",
  email: "contato@syntropicstudio.com.br",
  sameAs: ["https://instagram.com/syntropicstudio", "https://www.tiktok.com/@syntropic.studio"],
  knowsLanguage: ["pt-BR", "en", "es"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${syntropicDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
        <AberturaMarca />
        {children}
      </body>
    </html>
  );
}
