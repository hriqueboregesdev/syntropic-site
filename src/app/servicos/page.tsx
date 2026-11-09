import type { Metadata } from "next";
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
            <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-x-6">
              <div className="md:col-span-7 md:col-start-6 md:row-start-1">
                <p className="s-pg-apoio">{servicos.apoio}</p>
                <SiteLink to={linkContato} className="s-botao-escuro mt-6">{servicos.cta}</SiteLink>
              </div>
              <nav aria-label="As três perguntas" className="md:col-span-4 md:row-start-1">
                <ul className="s-servico-indice">{servicos.frentes.map((f) => <li key={f.id}><a href={`#${f.id}`}>{f.pergunta}</a></li>)}</ul>
              </nav>
            </div>
          </div>
        </section>
        <Frentes itens={servicos.frentes} />
        <FrentesApoio titulo={servicos.rotuloApoio} itens={servicos.apoios} />
      </main>
      <Fechamento titulo={servicos.fechamento.titulo} cta={servicos.fechamento.cta} ctaLink={linkWhatsAppCom("Olá! Vi os serviços no site da Syntropic Studio e quero entender o que faz sentido para a minha empresa.")} />
      <Footer />
    </>
  );
}
