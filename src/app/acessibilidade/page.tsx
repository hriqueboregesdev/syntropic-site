import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura, Documento } from "@/components/sites/syntropic/pagina";
import { IndiceLeitura } from "@/components/sites/syntropic/indice-leitura";
import { acessibilidade as doc } from "@/config/legal";

export const metadata: Metadata = { title: "Acessibilidade · Syntropic Studio", description: doc.apoio };

export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={doc.titulo} apoio={doc.apoio} />
        <Documento atualizado={doc.atualizado} secoes={doc.secoes} />
        <IndiceLeitura itens={doc.secoes.map((s, i) => ({ id: `secao-${i + 1}`, rotulo: s.titulo }))} />
      </main>
      <Footer />
    </>
  );
}
