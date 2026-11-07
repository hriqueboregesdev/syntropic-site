import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { Abertura, Fechamento, ModeloDestaque, ModelosGrade } from "@/components/sites/syntropic/pagina";
import { linkContato, linkDemo, linkModelo, linkWhatsApp } from "@/config/links";
import { modelos } from "@/config/paginas";

export const metadata: Metadata = { title: "Modelos · Syntropic Studio", description: modelos.apoio, robots: { index: false, follow: false } };

/** Molde: claude.com/customers. Modelos de demonstração (negócios fictícios) feitos pelo estúdio. */
export default function Modelos() {
  const links = Object.fromEntries(modelos.outros.map((m) => [m.id, m.demo ? linkDemo(m.id, m.nome, m.demo) : linkModelo(m.id, m.nome)]));
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={modelos.titulo} apoio={modelos.apoio} cta={modelos.cta} ctaLink={linkContato} />
        <ModeloDestaque m={modelos.destaque} etiqueta={modelos.etiqueta} link={linkModelo(modelos.destaque.id, modelos.destaque.nome)} />
        <ModelosGrade rotulo={modelos.rotuloMais} itens={modelos.outros} etiqueta={modelos.etiqueta} links={links} />
      </main>
      <Fechamento titulo={modelos.fechamento.titulo} cta={modelos.fechamento.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
