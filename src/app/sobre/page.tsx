import type { Metadata } from "next";
import { IndiceLeitura } from "@/components/sites/syntropic/indice-leitura";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { AberturaEd, Compromissos, Fechamento, Listas, Principios } from "@/components/sites/syntropic/pagina";
import { SintropiaScroll } from "@/components/sites/syntropic/sintropia-scroll";
import { linkContato, linkWhatsApp } from "@/config/links";
import { sobre } from "@/config/paginas";

export const metadata: Metadata = { title: "Sobre · Syntropic Studio", description: sobre.apoio };

export default function Sobre() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AberturaEd titulo={sobre.titulo} apoio={sobre.apoio} cta={sobre.cta} ctaLink={linkContato} imagem={sobre.imagem} legenda={sobre.legenda} />
        <SintropiaScroll id="sintropia" {...sobre.sintropia} />
        <Principios rotulo={sobre.rotuloPrincipios} frase={sobre.fraseprincipios} itens={sobre.principios} />
        <Compromissos {...sobre.compromissos} />
        <Listas titulo={sobre.fatos.titulo} texto={sobre.fatos.texto} grupos={sobre.fatos.grupos} />
        <IndiceLeitura itens={[{ id: "sintropia", rotulo: "Sintropia" }, { id: "como-pensamos", rotulo: "Como pensamos" }, { id: "combinado", rotulo: "O combinado" }, { id: "estudio", rotulo: "O estúdio" }]} />
      </main>
      <Fechamento titulo={sobre.fechamento.titulo} cta={sobre.fechamento.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
