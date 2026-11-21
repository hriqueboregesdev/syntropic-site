import type { Metadata, Viewport } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { HeroHeading } from "@/components/sites/syntropic/hero-heading";
import { HomeVendas } from "@/components/sites/syntropic/home-vendas";
import { Footer } from "@/components/sites/syntropic/footer";

// Título do início: o nome e o que a empresa faz, para o Google entender a página (21/11/2026)
export const metadata: Metadata = { title: "Syntropic Studio · Site, Google e WhatsApp para empresas" };

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroHeading />
        <HomeVendas />
      </main>
      <Footer />
    </>
  );
}

// cor da barra do navegador no celular (Android): a mesma do topo da página
export const viewport: Viewport = { themeColor: "#4752C4" };
