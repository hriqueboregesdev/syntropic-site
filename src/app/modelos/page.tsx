import type { Metadata, Viewport } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ModelosNitro } from "@/components/sites/syntropic/modelos-nitro";

export const metadata: Metadata = { title: "Modelos de site · Syntropic Studio", description: "Modelos de site criados pela Syntropic Studio para empresas fictícias. Mais ramos em breve." };

/** Modelos: aba refeita no teste de 18/11/2026, só com a Caixa Quente Smash e o aviso de novos modelos. Rascunho a aprovar. */
export default function Modelos() {
  return (
    <>
      <Header />
      <main id="main-content"><ModelosNitro /></main>
      <Footer />
    </>
  );
}

// cor da barra do navegador no celular (Android): a mesma do topo da página
export const viewport: Viewport = { themeColor: "#4752C4" };
