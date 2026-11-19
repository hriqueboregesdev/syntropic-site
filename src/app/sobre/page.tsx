import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { SobreNitro } from "@/components/sites/syntropic/sobre-nitro";
import { sobre } from "@/config/paginas";

export const metadata: Metadata = { title: "Sobre · Syntropic Studio", description: sobre.apoio };

/** Teste 19/11/2026: a aba Sobre refeita na linguagem do site novo (página clara), a aprovar. */
export default function Sobre() {
  return (
    <>
      <Header />
      <main id="main-content"><SobreNitro /></main>
      <Footer />
    </>
  );
}
