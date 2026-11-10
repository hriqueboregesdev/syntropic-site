import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura, Compromissos, Fechamento, PerguntasAbrir, Principios } from "@/components/sites/syntropic/pagina";
import { linkWhatsAppCom } from "@/config/links";
import { negociosLocais as nl } from "@/config/paginas";

export const metadata: Metadata = { title: "Negócios locais · Syntropic Studio", description: nl.apoio };

const proposta = linkWhatsAppCom("Olá! Tenho um negócio local e quero uma proposta de página, Google e WhatsApp.");

export default function NegociosLocais() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={nl.titulo} apoio={nl.apoio} cta={nl.cta} ctaLink={proposta} />
        <Principios frase={nl.frase} itens={nl.perguntasCliente} />
        <Compromissos id="como-funciona" rotulo={nl.rotuloPassos} titulo={nl.tituloPassos} itens={nl.passos} />
        <Compromissos rotulo={nl.combinado.rotulo} titulo={nl.combinado.titulo} itens={nl.combinado.itens} />
        <PerguntasAbrir id="perguntas" titulo={nl.perguntas.titulo} itens={nl.perguntas.itens} />
      </main>
      <Fechamento titulo={nl.fechamento.titulo} cta={nl.fechamento.cta} ctaLink={proposta} />
      <Footer />
    </>
  );
}
