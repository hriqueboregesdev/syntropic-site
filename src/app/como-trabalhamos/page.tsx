import type { Metadata } from "next";
import { IndiceLeitura } from "@/components/sites/syntropic/indice-leitura";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Abertura, Fechamento, PassosEd, PerguntasAbrir } from "@/components/sites/syntropic/pagina";
import { linkDiagnostico, linkWhatsAppCom } from "@/config/links";
import { comoTrabalhamos as ct } from "@/config/paginas";

export const metadata: Metadata = { title: "Como trabalhamos · Syntropic Studio", description: ct.apoio };

export default function ComoTrabalhamos() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Abertura titulo={ct.titulo} apoio={ct.apoio} cta={ct.cta} ctaLink={linkDiagnostico} />
        <PassosEd rotulo={ct.rotulo} itens={ct.passos} />
        <PerguntasAbrir id="perguntas" titulo={ct.perguntas.titulo} itens={ct.perguntas.itens} />
        <IndiceLeitura itens={[...ct.passos.map((p) => ({ id: p.id, rotulo: p.titulo })), { id: "perguntas", rotulo: "Perguntas" }]} />
      </main>
      <Fechamento titulo={ct.fechamento.titulo} cta={ct.fechamento.cta} ctaLink={linkWhatsAppCom("Olá! Vi como a Syntropic Studio trabalha e quero começar uma conversa sobre a minha empresa.")} />
      <Footer />
    </>
  );
}
