import type { Metadata } from "next";
import { CampoSintropia } from "@/components/sites/syntropic/campo-sintropia";
import { IndiceLeitura } from "@/components/sites/syntropic/indice-leitura";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Fechamento, Frentes, FrentesApoio } from "@/components/sites/syntropic/pagina";
import { SiteLink } from "@/components/sites/syntropic/site-link";
import { linkContato, linkWhatsAppCom } from "@/config/links";
import { servicos } from "@/config/paginas";

export const metadata: Metadata = { title: "Serviços · Syntropic Studio", description: servicos.apoio };

export default function Servicos() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="pb-14 pt-10 md:pb-24 md:pt-16">
          <div className="a-container">
            <h1 className="s-pg-h1 max-w-[19em] !text-[clamp(40px,1.8rem+3.8vw,92px)]">{servicos.titulo}</h1>
            <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-12 md:gap-4"><div className="hidden md:col-span-4 md:block"><CampoSintropia colunas={11} cor="#141413" className="aspect-square w-full max-w-[240px]" /></div><div className="md:col-span-7 md:col-start-6">
              <p className="s-pg-apoio">{servicos.apoio}</p>
              <SiteLink to={linkContato} className="s-botao-escuro mt-6">{servicos.cta}</SiteLink>
            </div></div>
          </div>
        </section>
        <Frentes rotulo={servicos.rotulo} itens={servicos.frentes} />
        <FrentesApoio rotulo={servicos.rotuloApoio} itens={servicos.apoios} />
        <IndiceLeitura itens={[...servicos.frentes, ...servicos.apoios].map((f) => ({ id: f.id, rotulo: f.nome }))} />
      </main>
      <Fechamento titulo={servicos.fechamento.titulo} cta={servicos.fechamento.cta} ctaLink={linkWhatsAppCom("Olá! Vi os serviços no site da Syntropic Studio e quero entender o que faz sentido para a minha empresa.")} />
      <Footer />
    </>
  );
}
