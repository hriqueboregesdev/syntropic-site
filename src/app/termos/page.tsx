import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { Abertura, Documento } from "@/components/sites/syntropic/pagina";
import { termos } from "@/config/legal";

export const metadata: Metadata = { title: "Termos de uso · Syntropic Studio", description: termos.apoio };

export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={termos.titulo} apoio={termos.apoio} />
        <Documento atualizado={termos.atualizado} secoes={termos.secoes} />
      </main>
      <Footer />
    </>
  );
}
