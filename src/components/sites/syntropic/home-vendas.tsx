"use client";

import { useEffect, useRef } from "react";
import { SiteLink } from "./site-link";
import { IconeV6, type IconeNome } from "./icones-v6";
import { waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * Seções de venda da home (v6, 17/11/2026, revisão 2 a pedido do Henrique): textos de empresa premium, vitrine de modelos
 * com troca automática, linha do tempo animada no estilo da página "About" da Discord e entradas suaves ao rolar.
 * Substituem "Sintropia" (mosaico), "Onde atuamos" e "Como pensamos". Sem preço na página.
 * Fatos usados: serviço único site completo + Google; prazo combinado na proposta, sem prometer dias no site (Henrique, 19/11/2026); duas rodadas de ajustes (14/11/2026); a Syntropic
 * cuida de domínio, publicação e Google; assistência mensal opcional; orçamento por conversa (o diagnóstico gratuito saiu do site em 18/11/2026). O WhatsApp aparece pelo nome quando combina e pelo símbolo nas cores da marca nos botões (decisão do Henrique, 19/11/2026, que substitui a de 17/11); os links levam ao número. A vitrine de modelos saiu da home em 17/11/2026 (modelos desatualizados; novos virão).
 */
const WA_HOME = waComTexto("Olá! Vim pelo site da Syntropic e quero começar o site da minha empresa.");
const linkWa: SiteLinkDef = { id: "home-v6-wa", label: "Começar pelo WhatsApp", original: WA_HOME, local: WA_HOME, kind: "externo", status: "implementada" };

const entregas: { icone: IconeNome; rotulo: string; titulo: string; texto: string }[] = [
  {
    icone: "servico", rotulo: "Site", titulo: "Um site que leva o cliente até você.",
    texto: "Moderno, rápido no celular e preparado para o Google. Cada serviço ganha a sua própria página, e o caminho até uma conversa com a sua empresa está sempre a um toque.",
  },
  {
    icone: "pino", rotulo: "Google", titulo: "Presente na hora da procura.",
    texto: "Perfil da Empresa completo e alinhado ao site: categoria, horários, fotos e serviços, para que quem procura encontre você com as informações certas."
  },
];


const passos: { rotulo: string; titulo: string; texto: string; icone: IconeNome }[] = [
  { rotulo: "01", titulo: "Conversa", texto: "Você conta o que a sua empresa faz e o que precisa. Combinamos o que entra no projeto, o prazo e o valor na proposta.", icone: "busca" },
  { rotulo: "02", titulo: "Briefing", texto: "Você responde algumas perguntas pelo celular e envia fotos e informações. É a única parte que depende de você.", icone: "documento" },
  { rotulo: "03", titulo: "Criação", texto: "Criamos o site, registramos o domínio e organizamos o seu perfil no Google.", icone: "servico" },
  { rotulo: "04", titulo: "Revisão", texto: "Você vê tudo antes de publicar e pede o que quiser mudar. Duas rodadas de ajustes estão incluídas.", icone: "revisao" },
  { rotulo: "05", titulo: "No ar", texto: "Site publicado e Google configurado. Com a assistência mensal, seguimos cuidando de tudo.", icone: "ligado" },
];

const incluido: { titulo: string; texto: string }[] = [
  { titulo: "Prazo", texto: "Combinado na proposta, contado a partir do envio das fotos e informações." },
  { titulo: "Valor", texto: "Fechado na proposta. Você sabe o que está pagando antes de começar." },
  { titulo: "Ajustes", texto: "Duas rodadas de revisão antes de publicar." },
  { titulo: "Domínio e publicação", texto: "Cuidamos do registro do domínio, no nome da sua empresa, e da publicação do site. A taxa anual do domínio é da sua empresa, e avisamos antes." },
  { titulo: "Depois do ar", texto: "Assistência mensal opcional: hospedagem, atualizações, ajustes e suporte." },
];

/** entrada suave ao rolar (sem movimento com prefers-reduced-motion; sem JavaScript tudo aparece direto) */
function useRevelar() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-revela]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("is-in")); return; }
    document.documentElement.classList.add("v6-js");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* 18/11/2026, publicado em 19/11/2026: telas desenhadas (não são modelos) para as vitrines */

/** progresso da rolagem (0 quando o bloco entra por baixo, 1 quando sai por cima) em --p, sem loop */
function useProgressoRolagem<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.setProperty("--p", ".5"); return; }
    let raf = 0;
    const mede = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      el.style.setProperty("--p", Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))).toFixed(3));
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(mede); };
    mede();
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => { window.removeEventListener("scroll", pede); window.removeEventListener("resize", pede); cancelAnimationFrame(raf); };
  }, []);
  return ref;
}

/** celular com um site: o aparelho fica parado e o site dentro da tela rola junto com a página, como alguém navegando */
function TelaSite() {
  const ref = useProgressoRolagem<HTMLDivElement>();
  return (
    <div ref={ref} className="dt-celular-palco" data-progresso>
      <div className="dt-celular">
        <span className="dt-celular-ilha" />
        <div className="dt-celular-tela">
          <div className="dt-site">
            <div className="dt-site-topo"><i /><b /></div>
            <div className="dt-site-hero"><span /><span className="curta" /><em /></div>
            <div className="dt-site-cards"><span /><span /></div>
            <div className="dt-site-linhas"><span /><span /><span className="curta" /></div>
            <div className="dt-site-foto" />
            <div className="dt-site-linhas"><span /><span className="curta" /></div>
            <div className="dt-site-cards tres"><span /><span /><span /></div>
            <div className="dt-site-chamada"><span /><em /></div>
            <div className="dt-site-rodape"><i /><span /><span className="curta" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Perfil da Empresa desenhado no formato do Google, com os traços e as cores da Syntropic (empresa fictícia) */
const botoesPerfil: { icone: IconeNome; rotulo: string }[] = [
  { icone: "telefone", rotulo: "Ligar" }, { icone: "rota", rotulo: "Rotas" }, { icone: "globo", rotulo: "Site" },
  { icone: "salvar", rotulo: "Salvar" }, { icone: "compartilhar", rotulo: "Compartilhar" },
];
function TelaGoogle() {
  return (
    <div className="dt-perfil">
      <div className="dt-perfil-fotos"><span className="grande" /><span /><span /></div>
      <div className="dt-perfil-corpo">
        <strong className="dt-perfil-nome">Sua Empresa</strong>
        <div className="dt-perfil-nota">
          <b>4,9</b>
          <span className="dt-estrelas">{[0, 1, 2, 3, 4].map((n) => (<i key={n} style={{ ["--n" as string]: n }} />))}</span>
          <small>(128)</small>
        </div>
        <p className="dt-perfil-categoria">Loja de materiais · Passos, MG</p>
        <div className="dt-perfil-botoes">
          {botoesPerfil.map((b) => (<span key={b.rotulo}><i><IconeV6 nome={b.icone} className="dt-perfil-ic" /></i>{b.rotulo}</span>))}
        </div>
        <ul className="dt-perfil-info">
          <li><IconeV6 nome="pino" className="dt-perfil-info-ic" /><span className="barra" /></li>
          <li><IconeV6 nome="relogio" className="dt-perfil-info-ic" /><span><em>Aberto</em> · Fecha às 18:00</span></li>
          <li><IconeV6 nome="telefone" className="dt-perfil-info-ic" /><span className="barra curta" /></li>
        </ul>
      </div>
    </div>
  );
}

/** 18/11/2026, publicado em 19/11/2026: ícones da Syntropic flutuando no fundo, com desfoque de profundidade (no lugar dos quadrados) */
function Flutua({ icone, className }: { icone: IconeNome; className: string }) {
  return <span className={`dt-flutua ${className}`} aria-hidden="true"><IconeV6 nome={icone} className="dt-flutua-svg" /></span>;
}

function LinhaDoTempo() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const mede = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height));
      el.style.setProperty("--progresso", p.toFixed(3));
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(mede); };
    mede();
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => { window.removeEventListener("scroll", pede); window.removeEventListener("resize", pede); cancelAnimationFrame(raf); };
  }, []);
  return (
    <ol ref={ref} className="v6-tempo">
      {passos.map((p, i) => (
        <li key={p.titulo} className={`v6-tempo-item ${i % 2 ? "dir" : "esq"}`} data-revela>
          <span className="v6-tempo-ponto" aria-hidden="true" />
          <div className="v6-tempo-card">
            <span className="v6-tempo-rotulo">{p.rotulo}</span>
            <h3 className="v6-tempo-titulo">{p.titulo}</h3>
            <p className="v6-tempo-texto">{p.texto}</p>
          </div>
          <span className="v6-tempo-icone" aria-hidden="true"><IconeV6 nome={p.icone} className="v6-tempo-icone-svg" /></span>
        </li>
      ))}
    </ol>
  );
}

export function HomeVendas() {
  useRevelar();
  return (
    <>
      <section className="v6-secao" aria-labelledby="v6-entrega">
        <div className="a-container">
          <div className="v6-entrega-cabeca">
          <div data-revela>
            <p className="v6-rotulo">O serviço</p>
            <h2 id="v6-entrega" className="v6-titulo">Os dois lugares onde o cliente decide.</h2>
            <p className="v6-apoio">Antes de entrar em contato, o cliente pesquisa no Google e visita o seu site. Cuidamos dos dois, do primeiro desenho à publicação. E, se quiser, deixamos o WhatsApp Business pronto para atender quem chamar.</p>
          </div>
          </div>
          {/* 18/11/2026, publicado em 19/11/2026: vitrines grandes no jeito da home da Discord (moldura de vidro, tela + texto, lados alternados) */}
          <div className="dt-mostras">
            <Flutua icone="placa" className="dt-f1" />
            {entregas.map((e, i) => (
              <article key={e.rotulo} className={`dt-mostra ${i % 2 ? "inverte" : ""}`} data-revela>
                <div className="dt-mostra-midia" aria-hidden="true">{i === 0 ? <TelaSite /> : <TelaGoogle />}</div>
                <div className="dt-mostra-texto">
                  <div className="v6-card-topo">
                    <span className="v6-card-icone"><IconeV6 nome={e.icone} className="v6-card-icone-svg" /></span>
                    <span className="v6-card-rotulo">{e.rotulo}</span>
                  </div>
                  <h3 className="dt-mostra-titulo">{e.titulo}</h3>
                  <p className="v6-card-texto">{e.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v6-secao" aria-labelledby="v6-como">
        <div className="a-container">
          <div className="v6-centro" data-revela>
            <p className="v6-rotulo">Como funciona</p>
            <h2 id="v6-como" className="v6-titulo">Do primeiro contato ao site no ar.</h2>
          </div>
          <Flutua icone="engrenagem" className="dt-f3" />
          <Flutua icone="camadas" className="dt-f2" />
          <LinhaDoTempo />
        </div>
      </section>

      <section className="v6-secao" aria-labelledby="v6-incluido">
        <div className="a-container">
          <div className="v6-ficha" data-revela>
            <div className="v6-ficha-cabeca">
              <p className="v6-rotulo">O que está incluído</p>
              <h2 id="v6-incluido" className="v6-titulo">Tudo combinado antes de começar.</h2>
            </div>
            <dl className="v6-ficha-lista">
              {incluido.map((c) => (
                <div key={c.titulo} className="v6-ficha-linha"><dt>{c.titulo}</dt><dd>{c.texto}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="v6-secao v6-secao-fim" aria-labelledby="v6-chamada">
        <div className="a-container">
          <Flutua icone="codigo" className="dt-f4" />
          <Flutua icone="lampada" className="dt-f5" />
          <div className="v6-chamada dt-chamada" data-revela>
            <span className="v6-chamada-orbita" aria-hidden="true"><IconeV6 nome="whatsapp" className="v6-chamada-icone" /></span>
            <h2 id="v6-chamada" className="v6-titulo v6-chamada-titulo">Vamos começar o site da sua empresa?</h2>
            <p className="v6-chamada-texto">Conte o que a sua empresa faz. Mandamos uma proposta clara, com o que entra, o prazo e o valor, antes de começar.</p>
            <SiteLink to={linkWa} className="v6-botao v6-botao-branco v6-botao-g">{linkWa.label}</SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}
