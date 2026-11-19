import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ContatoNitro } from "@/components/sites/syntropic/contato-nitro";

export const metadata: Metadata = { title: "Contato · Syntropic Studio", description: "Conte o que a sua empresa precisa. Respondemos com clareza, sem formulário e sem compromisso." };

/** Teste 19/11/2026: a aba Contato refeita na linguagem do site novo (a página é a própria conversa), a aprovar. */
export default function Contato() {
  return (
    <>
      <Header />
      <main id="main-content"><ContatoNitro /></main>
      <Footer />
    </>
  );
}
