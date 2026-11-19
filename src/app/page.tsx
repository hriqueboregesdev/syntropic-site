import type { Viewport } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { HeroHeading } from "@/components/sites/syntropic/hero-heading";
import { HomeVendas } from "@/components/sites/syntropic/home-vendas";
import { Footer } from "@/components/sites/syntropic/footer";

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
