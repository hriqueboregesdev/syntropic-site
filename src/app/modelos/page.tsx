import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { AberturaModelos, Fechamento, ModelosVitrine } from "@/components/sites/syntropic/pagina";
import { linkContato, linkDemo, linkModelo, linkWhatsApp } from "@/config/links";
import { modelos } from "@/config/paginas";

export const metadata: Metadata = { title: "Modelos · Syntropic Studio", description: modelos.apoio, robots: { index: false, follow: false } };

/** Molde: anthropic.com/research (abertura) + grade lado a lado. Só heros de templates (negócios fictícios). */
export default function Modelos() {
  const links = Object.fromEntries(modelos.heros.map((m) => [m.id, m.demo ? linkDemo(m.id, m.nome, m.demo) : linkModelo(m.id, m.nome)]));
  return (
    <>
      <Header />
      <main id="main-content">
        <AberturaModelos rotulo={modelos.titulo} frase={modelos.frase} apoio={modelos.apoio} itens={modelos.itens} />
        <ModelosVitrine itens={modelos.heros} etiqueta={modelos.etiqueta} links={links} breve={{ ...modelos.breve, link: linkContato }} />
      </main>
      <Fechamento titulo={modelos.fechamento.titulo} apoio={modelos.fechamento.apoio} cta={modelos.fechamento.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
