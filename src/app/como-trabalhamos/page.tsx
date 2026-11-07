import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { Abertura, Fechamento, Passos, Perguntas } from "@/components/sites/syntropic/pagina";
import { linkContato, linkWhatsApp } from "@/config/links";
import { comoTrabalhamos as ct } from "@/config/paginas";

export const metadata: Metadata = { title: "Como trabalhamos · Syntropic Studio", description: ct.apoio, robots: { index: false, follow: false } };

/** Molde: seções "How we hire" e FAQ da página Careers de anthropic.com. Textos em rascunho para aprovação. */
export default function ComoTrabalhamos() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={ct.titulo} apoio={ct.apoio} cta={ct.cta} ctaLink={linkContato} />
        <Passos rotulo={ct.rotulo} itens={ct.passos} />
        <Perguntas titulo={ct.perguntas.titulo} itens={ct.perguntas.itens} />
      </main>
      <Fechamento titulo={ct.fechamento.titulo} cta={ct.fechamento.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
