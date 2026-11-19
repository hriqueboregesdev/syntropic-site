import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ComoFunciona } from "@/components/sites/syntropic/como-funciona";

export const metadata: Metadata = { title: "Como funciona · Syntropic Studio", description: "Da conversa à publicação: como a Syntropic Studio organiza o que a sua empresa já tem num site pronto para receber clientes." };

/** Como funciona: página refeita no teste de 18/11/2026 ("Ordem que cresce" em cena). Rascunho a aprovar. */
export default function ComoTrabalhamos() {
  return (
    <>
      <Header />
      <main id="main-content"><ComoFunciona /></main>
      <Footer />
    </>
  );
}
