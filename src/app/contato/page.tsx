import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { Abertura, Grade } from "@/components/sites/syntropic/pagina";
import { linkWhatsApp } from "@/config/links";
import { contato } from "@/config/paginas";

export const metadata: Metadata = { title: "Contato · Syntropic Studio", description: contato.apoio, robots: { index: false, follow: false } };

export default function Contato() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={contato.titulo} apoio={contato.apoio} cta={contato.cta} ctaLink={linkWhatsApp} />
        <Grade rotulo={contato.rotulo} itens={contato.canais} />
      </main>
      <Footer />
    </>
  );
}
