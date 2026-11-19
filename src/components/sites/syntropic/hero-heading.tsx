import { hero, waComTexto, type SiteLinkDef } from "@/config/links";
import { SiteLink } from "./site-link";
import { IconeV6 } from "./icones-v6";

/**
 * Abertura da home (v6, 17/11/2026), no jeito do topo do site da Discord: texto à esquerda, desenho à direita, dois botões.
 * O desenho é feito com as peças da marca, no mesmo traço dos ícones: uma janela de site, o clique (escolhida), o aviso
 * de cliente chegando e as barras de crescimento. Ícones exclusivos da abertura (18/11/2026). Nada de telas de modelos aqui.
 */
const comecar: SiteLinkDef = (() => { const u = waComTexto("Olá! Vim pelo site da Syntropic e quero começar o site da minha empresa."); return { id: "hero-comecar", label: "Começar meu projeto", original: u, local: u, kind: "externo", status: "implementada" }; })();
const servico: SiteLinkDef = { id: "hero-servico", label: "Conhecer o serviço", original: "/servicos", local: "/servicos", kind: "interno", status: "implementada" };

export function HeroHeading() {
  return (
    <section className="v6-hero-palco" aria-labelledby="v6-hero-titulo">
      <div className="a-container v6-hero-grade">
        <div className="v6-hero-texto">
          <h1 id="v6-hero-titulo" className="v6-hero-h1">{hero.titulo}</h1>
          <p className="v6-hero-sub">{hero.apoio}</p>
          <div className="v6-hero-acoes">
            <SiteLink to={comecar} className="v6-hero-btn v6-hero-btn-branco"><IconeV6 nome="whatsapp" className="v6-hero-btn-ic" />{comecar.label}</SiteLink>
            <SiteLink to={servico} className="v6-hero-btn v6-hero-btn-blurple">{servico.label}</SiteLink>
          </div>
        </div>
        <div className="v6-hero-arte" aria-hidden="true">
          <div className="v6-arte-janela">
            <div className="v6-arte-barra"><i /><i /><i /><span /></div>
            <div className="v6-arte-corpo">
              <span className="v6-arte-titulo" />
              <span className="v6-arte-linha" />
              <span className="v6-arte-linha curta" />
              <span className="v6-arte-botao" />
              <div className="v6-arte-cards"><span /><span /><span /></div>
            </div>
          </div>
          {/* 18/11/2026: ícones só da abertura, que não se repetem na home (pedido do Henrique) */}
          <span className="v6-arte-peca v6-arte-clique"><IconeV6 nome="clique" className="v6-arte-svg" /></span>
          <span className="v6-arte-peca v6-arte-aviso"><IconeV6 nome="aviso" className="v6-arte-svg" /></span>
          <span className="v6-arte-peca v6-arte-cresce"><IconeV6 nome="crescimento" className="v6-arte-svg" /></span>
        </div>
      </div>
    </section>
  );
}
