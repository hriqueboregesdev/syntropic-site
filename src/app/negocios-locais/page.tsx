import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura, PerguntasAbrir } from "@/components/sites/syntropic/pagina";
import { CartoesLocais, FechamentoEscuro, Fileira, Valores } from "@/components/sites/syntropic/pagina-ref";
import { linkWhatsAppCom } from "@/config/links";
import { negociosLocais as nl } from "@/config/paginas";
import { linkBriefing } from "@/config/briefing";

export const metadata: Metadata = { title: "Syntropic Studio", description: nl.apoio };

const proposta = linkWhatsAppCom("Olá! Tenho um negócio local e quero uma proposta de página, Google e WhatsApp.");

/** Molde: página Company e cartões da home da referência. */
export default function NegociosLocais() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={nl.titulo} apoio={nl.apoio} cta={nl.cta} ctaLink={linkBriefing} />
        <CartoesLocais id="o-que-entregamos" rotulo={nl.rotuloEntregas} titulo={nl.frase} itens={nl.perguntasCliente} nota={nl.notaEntregas} />
        <Fileira id="como-funciona" rotulo={nl.rotuloPassos} itens={nl.passos} numerado colunas={3} />
        <Valores id="combinado" titulo={nl.combinado.titulo} itens={nl.combinado.itens} />
        <PerguntasAbrir id="perguntas" titulo={nl.perguntas.titulo} itens={nl.perguntas.itens} tituloClasse="s-ref-h2" />
      </main>
      <FechamentoEscuro titulo={nl.fechamento.titulo} apoio={nl.fechamento.apoio} cta={nl.fechamento.cta} ctaLink={proposta} />
      <Footer />
    </>
  );
}
