import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura } from "@/components/sites/syntropic/pagina";
import { DocumentoRef } from "@/components/sites/syntropic/pagina-ref";
import { termos } from "@/config/legal";

export const metadata: Metadata = { title: "Termos de uso · Syntropic Studio", description: termos.apoio };

export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={termos.titulo} apoio={termos.apoio} />
        <DocumentoRef atualizado={termos.atualizado} secoes={termos.secoes} />
      </main>
      <Footer />
    </>
  );
}
