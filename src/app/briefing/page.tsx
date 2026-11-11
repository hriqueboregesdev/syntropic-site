import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { SiteLink } from "@/components/sites/syntropic/site-link";
import { FechamentoEscuro, Fileira, Valores } from "@/components/sites/syntropic/pagina-ref";
import { EscolhaPacote } from "@/components/sites/syntropic/briefing-escolha";
import { briefing as b, linkEscolha } from "@/config/briefing";

export const metadata: Metadata = {
  title: "Comece seu projeto · Syntropic Studio",
  description: b.apoio,
  robots: { index: false, follow: false },
  openGraph: { title: b.titulo, description: "Site, perfil no Google e WhatsApp prontos, em seu nome e com valor fechado. Comece pelo briefing.", url: "/briefing" },
  alternates: { canonical: "/briefing" },
};

/** Entrada do briefing: o que o cliente recebe, escolha do pacote e o caminho até o contrato. */
export default function Briefing() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="pb-16 pt-12 md:pb-24 md:pt-16">
          <div className="a-container">
            <p className="s-pg-rotulo">Site · Google · WhatsApp</p>
            <h1 className="s-pg-h1 mt-4 max-w-[16em] !text-[clamp(40px,1.8rem+3.8vw,92px)]">{b.titulo}</h1>
            <div className="mt-8 md:mt-10 md:grid md:grid-cols-2 md:gap-4">
              <div className="md:col-start-2">
                <p className="s-pg-apoio">{b.apoio}</p>
                <SiteLink to={linkEscolha} className="s-botao-escuro mt-6">{b.cta}</SiteLink>
              </div>
            </div>
          </div>
        </section>

        <section id="escolha" className="a-container scroll-mt-28 pb-16 md:pb-28">
          <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-10 md:pt-14 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-4">
              <h2 className="s-ref-rotulo">{b.escolha.rotulo}</h2>
              <p className="s-ref-h2 mt-3">{b.escolha.titulo}</p>
              <p className="s-ref-corpo mt-4 max-w-[40ch]">{b.escolha.texto}</p>
            </div>
            <div className="lg:col-span-8">
              <EscolhaPacote validade={b.escolha.validade} />
            </div>
          </div>
        </section>

        <Fileira id="o-que-voce-ganha" rotulo={b.ganha.rotulo} itens={b.ganha.itens} colunas={3} />
        <Valores id="o-que-entregamos" titulo={b.entregas.titulo} texto={b.entregas.texto} itens={b.entregas.itens} />
        <Fileira id="como-funciona" rotulo={b.passos.rotulo} itens={b.passos.itens} numerado colunas={3} />
        <Valores id="combinado" titulo={b.combinado.titulo} itens={b.combinado.itens} />

        <section className="a-container pb-16 md:pb-28">
          <div className="s-ref-painel grid gap-6 lg:grid-cols-12 lg:gap-x-6">
            <h2 className="s-ref-rotulo lg:col-span-4">{b.combinado.naoFazemos.rotulo}</h2>
            <ul className="s-ref-lista lg:col-span-6 lg:col-start-7">{b.combinado.naoFazemos.itens.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>
      </main>
      <FechamentoEscuro titulo={b.fechamento.titulo} apoio={b.fechamento.apoio} cta={b.fechamento.cta} ctaLink={linkEscolha} />
      <Footer />
    </>
  );
}
