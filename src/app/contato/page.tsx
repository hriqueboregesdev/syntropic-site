import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ContatoEd } from "@/components/sites/syntropic/pagina";
import { linkWhatsApp } from "@/config/links";
import { contato } from "@/config/paginas";

export const metadata: Metadata = { title: "Contato · Syntropic Studio", description: contato.apoio };

export default function Contato() {
  return (
    <>
      <Header />
      <main id="main-content">
        <ContatoEd titulo={contato.titulo} apoio={contato.apoio} cta={contato.cta} ctaLink={linkWhatsApp} canais={contato.canais} preparo={contato.preparo} fatos={contato.fatos} imagem={contato.imagem} legenda={contato.legenda} />
      </main>
      <Footer />
    </>
  );
}
