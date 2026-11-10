import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura } from "@/components/sites/syntropic/pagina";
import { Fatos, FechamentoEscuro, FiguraLarga, Fileira } from "@/components/sites/syntropic/pagina-ref";
import { PainelCarrossel, SintropiaPainel } from "@/components/sites/syntropic/painel-carrossel";
import { linkContato, linkWhatsApp } from "@/config/links";
import { sobre } from "@/config/paginas";

export const metadata: Metadata = { title: "Sobre · Syntropic Studio", description: sobre.apoio };

/** Molde: página Company da referência (abertura, fileira de 4, painel com carrossel, valores, fatos, faixa escura). */
export default function Sobre() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={sobre.titulo} apoio={sobre.apoio} cta={sobre.cta} ctaLink={linkContato} />
        <FiguraLarga src={sobre.imagem} legenda={sobre.legenda} />
        <Fileira id="combinado" rotulo={sobre.compromissos.rotulo} itens={sobre.compromissos.itens} />
        <PainelCarrossel id="como-pensamos" titulo={sobre.rotuloPrincipios} texto={sobre.fraseprincipios} itens={sobre.principios} />
        <SintropiaPainel id="sintropia" {...sobre.sintropia} />
        <Fatos titulo={sobre.fatos.titulo} texto={sobre.fatos.texto} grupos={sobre.fatos.grupos} />
      </main>
      <FechamentoEscuro titulo={sobre.fechamento.titulo} apoio={sobre.fechamento.apoio} cta={sobre.fechamento.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
