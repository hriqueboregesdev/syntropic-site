import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { AberturaIndice, Fechamento, Frentes, FrentesApoio } from "@/components/sites/syntropic/pagina";
import { linkContato, linkWhatsAppCom } from "@/config/links";
import { servicos } from "@/config/paginas";

export const metadata: Metadata = { title: "Serviços · Syntropic Studio", description: servicos.apoio };

export default function Servicos() {
  return (
    <>
      <Header />
      <main id="main-content">
        <AberturaIndice titulo={servicos.titulo} apoio={servicos.apoio} cta={servicos.cta} ctaLink={linkContato} rotuloIndice="As três perguntas" indice={servicos.frentes.map((f) => ({ id: f.id, rotulo: f.pergunta }))} />
        <Frentes itens={servicos.frentes} />
        <FrentesApoio titulo={servicos.rotuloApoio} itens={servicos.apoios} />
      </main>
      <Fechamento titulo={servicos.fechamento.titulo} cta={servicos.fechamento.cta} ctaLink={linkWhatsAppCom("Olá! Vi os serviços no site da Syntropic Studio e quero entender o que faz sentido para a minha empresa.")} />
      <Footer />
    </>
  );
}
