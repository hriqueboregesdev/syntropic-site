import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { Abertura, Fechamento, Grade } from "@/components/sites/syntropic/pagina";
import { linkContato, linkWhatsApp } from "@/config/links";
import { servicos } from "@/config/paginas";

export const metadata: Metadata = { title: "Serviços · Syntropic Studio", description: servicos.apoio, robots: { index: false, follow: false } };

export default function Servicos() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={servicos.titulo} apoio={servicos.apoio} cta={servicos.cta} ctaLink={linkContato} />
        <Grade rotulo={servicos.rotulo} itens={servicos.frentes} />
      </main>
      <Fechamento titulo={servicos.fechamento.titulo} cta={servicos.fechamento.cta} ctaLink={linkWhatsApp} />
      <Footer />
    </>
  );
}
