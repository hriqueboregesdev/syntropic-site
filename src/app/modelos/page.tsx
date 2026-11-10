import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura, ModelosVitrine } from "@/components/sites/syntropic/pagina";
import { FechamentoEscuro } from "@/components/sites/syntropic/pagina-ref";
import { linkContato, linkDemo, linkModelo, linkWhatsAppCom } from "@/config/links";
import { modelos } from "@/config/paginas";

export const metadata: Metadata = { title: "Modelos · Syntropic Studio", description: modelos.apoio };

/** Molde: referência/research (abertura) + grade lado a lado. Só heros de templates (negócios fictícios). */
export default function Modelos() {
  const links = Object.fromEntries(modelos.heros.map((m) => [m.id, m.demo ? linkDemo(m.id, m.nome, m.demo) : linkModelo(m.id, m.nome)]));
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={modelos.frase} apoio={modelos.apoio} />
        <ModelosVitrine itens={modelos.heros} etiqueta={modelos.etiqueta} links={links} breve={{ ...modelos.breve, link: linkContato }} criterios={modelos.itens} />
      </main>
      <FechamentoEscuro titulo={modelos.fechamento.titulo} apoio={modelos.fechamento.apoio} cta={modelos.fechamento.cta} ctaLink={linkWhatsAppCom("Olá! Vi os modelos no site da Syntropic Studio e quero algo nesse estilo para a minha empresa.")} />
      <Footer />
    </>
  );
}
