import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { Abertura, BlocoCinza, Fechamento, Grade, Listas, Texto } from "@/components/sites/syntropic/pagina";
import { linkContato, linkWhatsApp } from "@/config/links";
import { sobre } from "@/config/paginas";

export const metadata: Metadata = { title: "Sobre · Syntropic Studio", description: sobre.apoio, robots: { index: false, follow: false } };

/** Molde: página "Company" de anthropic.com. */
export default function Sobre() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={sobre.titulo} apoio={sobre.apoio} cta={sobre.cta} ctaLink={linkContato} />
        <Grade rotulo={sobre.rotuloPrincipios} itens={sobre.principios} />
        <BlocoCinza id="fundador" titulo={sobre.quem.titulo} texto={sobre.quem.texto} nome={sobre.quem.nome} bio={sobre.quem.bio} imagem={sobre.quem.imagem} posicao={sobre.quem.posicao} />
        <Texto id="sintropia" titulo={sobre.sintropia.titulo} texto={sobre.sintropia.texto} />
        <Listas titulo={sobre.fatos.titulo} texto={sobre.fatos.texto} grupos={sobre.fatos.grupos} />
      </main>
      <Fechamento titulo={sobre.fechamento.titulo} cta={sobre.fechamento.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
