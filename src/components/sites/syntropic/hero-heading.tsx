"use client";

import { useEffect, useRef } from "react";
import { SiteLink } from "./site-link";
import { hero, heroModelos, linkWhatsApp } from "@/config/links";

const palavras = `${hero.titulo} ${hero.apoio}`.split(" ");
const totalLetras = palavras.join("").length;
const CLAY = "#D97757";

/**
 * Abertura institucional: a frase fica presa na tela e cada letra ganha o laranja da marca conforme a rolagem.
 * A animação roda no próprio navegador (CSS scroll-driven); onde isso não existe, um script faz o mesmo.
 */
export function HeroHeading() {
  const secao = useRef<HTMLElement>(null);
  useEffect(() => {
    const s = secao.current;
    if (!s || CSS.supports("animation-timeline", "view()") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letras = [...s.querySelectorAll<HTMLElement>(".s-letra")];
    let raf = 0;
    const mede = () => {
      raf = 0;
      const r = s.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (84 - r.top) / Math.max(1, r.height - (window.innerHeight - 84))));
      letras.forEach((el, i) => { el.style.color = i / letras.length < p ? CLAY : ""; });
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(mede); };
    mede();
    window.addEventListener("scroll", pede, { passive: true });
    return () => { window.removeEventListener("scroll", pede); cancelAnimationFrame(raf); };
  }, []);

  let n = 0;
  return (
    <section ref={secao} data-acento={CLAY} className="s-hero-palco h-[230svh] md:h-[260svh]">
      <div className="sticky top-[84px] flex h-[calc(100svh-84px)] items-center">
        <div className="a-container w-full">
          <h1 className="s-hero-scroll max-w-[20em]" aria-label={`${hero.titulo} ${hero.apoio}`} style={{ "--n": totalLetras } as React.CSSProperties}>
            {palavras.map((p, i) => (
              <span key={i} aria-hidden>
                <span className="inline-block whitespace-nowrap">{[...p].map((c, j) => <span key={j} className="s-letra" style={{ "--i": n++ } as React.CSSProperties}>{c}</span>)}</span>{i < palavras.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
            <SiteLink to={linkWhatsApp} className="s-botao-escuro s-hero-acao">Conversar no WhatsApp</SiteLink>
            <SiteLink to={heroModelos} className="s-botao-contorno s-hero-acao">{heroModelos.label}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
