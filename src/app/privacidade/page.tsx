import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { DocumentoNitro } from "@/components/sites/syntropic/documento-nitro";
import { privacidade as doc } from "@/config/legal";

export const metadata: Metadata = { title: "Política de privacidade · Syntropic Studio", description: doc.apoio };

/** Documento no visual novo (19/11/2026). */
export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content"><DocumentoNitro doc={doc} rotulo="Documento" /></main>
      <Footer />
    </>
  );
}
