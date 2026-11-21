import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { SiteLink } from "@/components/sites/syntropic/site-link";
import { IconeV6, type IconeNome } from "@/components/sites/syntropic/icones-v6";
import { PlanoMontavel } from "@/components/sites/syntropic/servicos-nitro";
import { briefing as b, linkSoBriefing } from "@/config/briefing";

export const metadata: Metadata = {
  title: "Syntropic Studio",
  description: b.apoio,
  robots: { index: false, follow: false },
  openGraph: { title: "Syntropic Studio", description: "Site, Perfil no Google e WhatsApp Business em seu nome e com valor fechado. Monte o seu plano e comece pelo briefing.", url: "/briefing", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }] },
  alternates: { canonical: "/briefing" },
};

/** Entrada do briefing (19/11/2026, visual novo): monte o plano, veja o total e siga para o formulário. */
export default function Briefing() {
  return (
    <>
      <Header />
      <main id="main-content">
        <div className="sn-pagina dc-pagina">
          <section className="sn-topo" aria-labelledby="bf-titulo">
            <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" />
            <div className="a-container sn-topo-dentro">
              <p className="sn-rotulo">Começar</p>
              <h1 id="bf-titulo" className="sn-h1">{b.titulo}</h1>
              <p className="sn-apoio">{b.apoio}</p>
              <div className="cn-acoes">
                <Link href="/briefing/preencher" className="sn-botao sn-botao-branco"><IconeV6 nome="documento" className="sn-botao-ic" />Começar o briefing</Link>
                <a href="#plano" className="sn-botao sn-botao-branco"><IconeV6 nome="camadas" className="sn-botao-ic" />Ver os planos</a>
              </div>
            </div>
          </section>

          <section id="plano" className="sn-secao bf-secao" aria-label="Monte o seu plano">
            <div className="a-container">
              <PlanoMontavel destino="/briefing/preencher" rotulo="Começar o briefing" />
              <p className="bf-so">Ainda não decidiu? <SiteLink to={linkSoBriefing}>Responda só o briefing</SiteLink> e a gente conversa antes do contrato.</p>
            </div>
          </section>

          <section className="sn-secao bf-secao" aria-labelledby="bf-como">
            <div className="a-container">
              <div className="sn-cabeca">
                <p className="sn-rotulo">Como funciona</p>
                <h2 id="bf-como" className="sn-titulo">Três passos, pelo celular.</h2>
              </div>
              <ol className="bf-passos">
                {b.passos.map((p, i) => (
                  <li key={p.titulo}>
                    <span className="bf-ic"><IconeV6 nome={p.icone as IconeNome} className="bf-ic-svg" /></span>
                    <span className="bf-num">{String(i + 1).padStart(2, "0")}</span>
                    <strong>{p.titulo}</strong>
                    <p>{p.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="sn-secao bf-secao bf-fim" aria-labelledby="bf-combinado">
            <div className="a-container">
              <div className="sn-cabeca">
                <p className="sn-rotulo">O combinado</p>
                <h2 id="bf-combinado" className="sn-titulo">Por escrito, antes de começar.</h2>
              </div>
              <ul className="bf-combinado">
                {b.combinado.map((c) => (<li key={c.titulo}><span className="bf-check"><IconeV6 nome="revisao" className="bf-check-svg" /></span><div><strong>{c.titulo}</strong><p>{c.texto}</p></div></li>))}
              </ul>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
