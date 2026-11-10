import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura } from "@/components/sites/syntropic/pagina";
import { DocumentoRef } from "@/components/sites/syntropic/pagina-ref";
import { acessibilidade as doc } from "@/config/legal";

export const metadata: Metadata = { title: "Acessibilidade · Syntropic Studio", description: doc.apoio };

export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={doc.titulo} apoio={doc.apoio} />
        <DocumentoRef atualizado={doc.atualizado} secoes={doc.secoes} />
      </main>
      <Footer />
    </>
  );
}
