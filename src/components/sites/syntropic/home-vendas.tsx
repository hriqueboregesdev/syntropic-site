"use client";

import { useEffect, useRef } from "react";
import { SiteLink } from "./site-link";
import { IconeV6, type IconeNome } from "./icones-v6";
import { waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * Seções de venda da home (v6, 17/11/2026, revisão 2 a pedido do Henrique): textos de empresa premium, vitrine de modelos
 * com troca automática, linha do tempo animada no estilo da página "About" da Discord e entradas suaves ao rolar.
 * Substituem "Sintropia" (mosaico), "Onde atuamos" e "Como pensamos". Sem preço na página.
 * Fatos usados: serviço único site completo + Google; até 7 dias úteis; duas rodadas de ajustes (14/11/2026); a Syntropic
 * cuida de domínio, publicação e Google; assistência mensal; diagnóstico por conversa. A palavra "WhatsApp" não aparece no site (pedido de 17/11/2026); os links levam ao número. A vitrine de modelos saiu da home em 17/11/2026 (modelos desatualizados; novos virão).
 */
const WA_HOME = waComTexto("Olá! Quero saber o que o meu cliente encontra hoje quando procura o meu negócio.");
const linkWa: SiteLinkDef = { id: "home-v6-wa", label: "Pedir diagnóstico gratuito", original: WA_HOME, local: WA_HOME, kind: "externo", status: "implementada" };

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
  { rotulo: "01", titulo: "Diagnóstico", texto: "Você manda o nome da empresa e a gente mostra o que o cliente encontra hoje quando procura por você.", icone: "busca" },
  { rotulo: "02", titulo: "Briefing", texto: "Você responde algumas perguntas pelo celular e envia fotos e informações. É a única parte que depende de você.", icone: "documento" },
  { rotulo: "03", titulo: "Criação", texto: "Criamos o site, registramos o domínio e organizamos o seu perfil no Google.", icone: "servico" },
  { rotulo: "04", titulo: "Revisão", texto: "Você vê tudo antes de publicar e pede o que quiser mudar. Duas rodadas de ajustes estão incluídas.", icone: "revisao" },
  { rotulo: "05", titulo: "No ar", texto: "Site publicado e Google configurado em até 7 dias úteis. Com a assistência mensal, seguimos cuidando de tudo.", icone: "ligado" },
];

const incluido: { titulo: string; texto: string }[] = [
  { titulo: "Prazo", texto: "Até 7 dias úteis, contados a partir do envio das fotos e informações." },
  { titulo: "Valor", texto: "Fechado na proposta. Você sabe o que está pagando antes de começar." },
  { titulo: "Ajustes", texto: "Duas rodadas de revisão antes de publicar." },
  { titulo: "Domínio e publicação", texto: "Registro do domínio e publicação do site por nossa conta." },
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

/**
 * Ícones que "caem" conforme a rolagem e param no lugar (no jeito do site da Discord). Cada um tem a posição final,
 * a rotação de partida e o atraso; o movimento acompanha a rolagem, sem loop. Parado com prefers-reduced-motion.
 */
const quedas: { icone: IconeNome; x: number; y: number; t: number; rot: number; atraso: number; claro?: boolean }[] = [
  { icone: "celular", x: 8, y: 54, t: 92, rot: -24, atraso: 0 },
  { icone: "raio", x: 34, y: 18, t: 72, rot: 30, atraso: .08, claro: true },
  { icone: "cadeado", x: 52, y: 62, t: 86, rot: -18, atraso: .16 },
  { icone: "antena", x: 78, y: 10, t: 96, rot: 22, atraso: .05 },
  { icone: "pino", x: 82, y: 60, t: 74, rot: -30, atraso: .22, claro: true },
  { icone: "ligado", x: 22, y: 6, t: 64, rot: 16, atraso: .3 },
];
function Cascata() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.setProperty("--queda", "1"); return; }
    let raf = 0;
    const mede = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.95 - r.top) / (vh * 0.75)));
      el.style.setProperty("--queda", p.toFixed(3));
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(mede); };
    mede();
    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => { window.removeEventListener("scroll", pede); window.removeEventListener("resize", pede); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className="v6-cascata" aria-hidden="true">
      {quedas.map((q) => (
        <span key={q.icone} className={`v6-cai ${q.claro ? "claro" : ""}`} style={{ left: `${q.x}%`, top: `${q.y}%`, width: q.t, height: q.t, ["--rot" as string]: `${q.rot}deg`, ["--atraso" as string]: q.atraso }}>
          <IconeV6 nome={q.icone} className="v6-cai-svg" />
        </span>
      ))}
    </div>
  );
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
          <Cascata />
          <div data-revela>
            <p className="v6-rotulo">O serviço</p>
            <h2 id="v6-entrega" className="v6-titulo">Os dois lugares onde o cliente decide.</h2>
            <p className="v6-apoio">Antes de entrar em contato, o cliente pesquisa no Google e visita o seu site. Cuidamos dos dois, do primeiro desenho à publicação.</p>
          </div>
          </div>
          <div className="v6-grade-2">
            {entregas.map((e, i) => (
              <article key={e.rotulo} className="v6-card v6-card-luz" data-revela style={{ transitionDelay: `${i * 90}ms` }}
                onPointerMove={(ev) => { const r = ev.currentTarget.getBoundingClientRect(); ev.currentTarget.style.setProperty("--mx", `${ev.clientX - r.left}px`); ev.currentTarget.style.setProperty("--my", `${ev.clientY - r.top}px`); }}>
                <div className="v6-card-topo">
                  <span className="v6-card-icone"><IconeV6 nome={e.icone} className="v6-card-icone-svg" /></span>
                  <span className="v6-card-rotulo">{e.rotulo}</span>
                </div>
                <h3 className="v6-card-titulo">{e.titulo}</h3>
                <p className="v6-card-texto">{e.texto}</p>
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
          <div className="v6-chamada" data-revela>
            <span className="v6-chamada-orbita" aria-hidden="true"><IconeV6 nome="contato" className="v6-chamada-icone" /></span>
            <h2 id="v6-chamada" className="v6-titulo v6-chamada-titulo">Quer ver como o seu negócio aparece hoje?</h2>
            <p className="v6-chamada-texto">Mande o nome da sua empresa e receba um diagnóstico do que o seu cliente encontra hoje. Sem compromisso.</p>
            <SiteLink to={linkWa} className="v6-botao v6-botao-branco v6-botao-g">{linkWa.label}</SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}
