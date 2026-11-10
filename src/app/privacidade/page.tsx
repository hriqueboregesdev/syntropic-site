import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura } from "@/components/sites/syntropic/pagina";
import { DocumentoRef } from "@/components/sites/syntropic/pagina-ref";
import { privacidade } from "@/config/legal";

export const metadata: Metadata = { title: "Política de privacidade · Syntropic Studio", description: privacidade.apoio };

export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={privacidade.titulo} apoio={privacidade.apoio} />
        <DocumentoRef atualizado={privacidade.atualizado} secoes={privacidade.secoes} />
      </main>
      <Footer />
    </>
  );
}
