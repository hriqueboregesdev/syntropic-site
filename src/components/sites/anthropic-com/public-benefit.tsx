"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SiteLink } from "./site-link";
import { heroCta, sintropia } from "@/config/links";

/**
 * Palco "Sintropia" no lugar do palco do relatório da referência: mesma moldura em largura total que cresce com a rolagem
 * (recuo 30/32/52px → 0). A colagem animada da referência saiu; no lugar entra a referência aprovada "Pessoa pensando"
 * (syntropic-studio @ 2da9e00, SHA-256 bf4d0b9e…5a46), inteira, 1:1, contain, sobre um painel Ivory igual ao fundo do PNG.
 * Uma composição própria para este palco foi pedida ao Codex na issue #59.
 */
export function PublicBenefit() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current, stage = stageRef.current;
    if (!section || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTop = section.getBoundingClientRect().top + window.scrollY;
    const maxInset = () => (window.innerWidth >= 1280 ? 52 : window.innerWidth >= 768 ? 32 : 30);
    let target = 0, cur = 0, raf = 0;
    const measure = () => {
      const top = section.getBoundingClientRect().top;
      const end = window.innerHeight * 0.25;
      target = Math.max(target, Math.min(1, Math.max(0, (startTop - top) / Math.max(1, startTop - end))));
    };
    const step = () => {
      cur = reduce ? target : cur + (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.001) cur = target;
      const inset = maxInset() * (1 - cur);
      stage.style.left = `${inset}px`;
      stage.style.right = `${inset}px`;
      if (cur !== target) raf = requestAnimationFrame(step); else raf = 0;
    };
    const onScroll = () => { measure(); if (!raf) raf = requestAnimationFrame(step); };
    measure(); cur = target; step();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--color-gray-050)] py-8 lg:py-12" aria-labelledby="sintropia-title">
      <div className="relative w-full md:aspect-video md:min-h-[506px]">
        <div ref={stageRef} className="absolute inset-y-0 bg-[var(--s-soft-gray)]" aria-hidden />
        <div className="a-container relative grid h-full items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-12">
          <div className="s-palco-copy">
            <h2 id="sintropia-title" className="a-h2-display">{sintropia.titulo}</h2>
            <p className="mt-4 max-w-[520px] text-[var(--s-dark)]">{sintropia.texto}</p>
            <SiteLink to={heroCta} className="s-botao-escuro mt-6">{heroCta.label}</SiteLink>
          </div>
          <figure className="s-palco-arte">
            <Image
              src="/syntropic/ilustracao/01_pessoa_pensando_sem_rosto.png" width={1254} height={1254}
              sizes="(min-width: 768px) 40vw, 90vw" alt="" priority
              className="block h-auto w-full object-contain"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
