import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura } from "@/components/sites/syntropic/pagina";
import { Fatos, FechamentoEscuro, Fileira, PainelDetalhe } from "@/components/sites/syntropic/pagina-ref";
import { linkWhatsApp } from "@/config/links";
import { contato } from "@/config/paginas";

export const metadata: Metadata = { title: "Contato · Syntropic Studio", description: contato.apoio };

/** Molde: página Company da referência. Canais em fileira, preparo da conversa em painel bege, fatos e faixa escura. */
export default function Contato() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={contato.titulo} apoio={contato.apoio} cta={contato.cta} ctaLink={linkWhatsApp} />
        <Fileira rotulo={contato.rotulo} itens={contato.canais} />
        <PainelDetalhe id="preparo" titulo={contato.preparo.titulo} imagem={contato.imagem} legenda={contato.legenda} ultimo
          listas={[{ rotulo: "Vale contar", itens: contato.preparo.itens }]} />
        <Fatos titulo="O estúdio" grupos={contato.fatos.map((f) => ({ id: f.id, rotulo: f.titulo, itens: [f.texto] }))} />
      </main>
      <FechamentoEscuro titulo="O caminho mais rápido é o WhatsApp." cta={contato.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
