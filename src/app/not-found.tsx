import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { SiteLink } from "@/components/sites/syntropic/site-link";
import { IconeV6 } from "@/components/sites/syntropic/icones-v6";
import { home, linkContato, linkServicos } from "@/config/links";

// O Next.js já acrescenta <meta name="robots" content="noindex"> em toda resposta 404.
export const metadata: Metadata = { title: "Página não encontrada · Syntropic Studio", description: "O endereço que você abriu não existe neste site.", alternates: { canonical: null }, openGraph: { type: "website", locale: "pt_BR", siteName: "Syntropic Studio" } };

/** Página 404 no visual novo (19/11/2026): a mesma abertura com céu escuro das abas e os caminhos para voltar. */
export default function NaoEncontrada() {
  return (
    <>
      <Header />
      <main id="main-content">
        <div className="sn-pagina dc-pagina">
          <section className="sn-topo dc-404" aria-labelledby="nf-titulo">
            <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" /><span className="sn-brilho c" aria-hidden="true" />
            <div className="a-container sn-topo-dentro">
              <p className="sn-rotulo">Erro 404</p>
              <h1 id="nf-titulo" className="sn-h1">Esta página não existe.</h1>
              <p className="sn-apoio">O endereço pode ter mudado ou sido digitado errado. Siga por um destes caminhos.</p>
              <div className="sn-acoes">
                <SiteLink to={home} className="sn-botao sn-botao-branco"><IconeV6 nome="casa" className="sn-botao-ic" />Início</SiteLink>
                <SiteLink to={linkServicos} className="sn-botao sn-botao-branco"><IconeV6 nome="servico" className="sn-botao-ic" />Serviço</SiteLink>
                <SiteLink to={linkContato} className="sn-botao sn-botao-branco"><IconeV6 nome="envelope" className="sn-botao-ic" />Contato</SiteLink>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
