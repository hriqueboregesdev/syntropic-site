"use client";

import { useEffect, useRef } from "react";
import { SiteLink } from "./site-link";
import Image from "next/image";
import { heroCta, palco, sintropia } from "@/config/links";

/**
 * Palco "Sintropia" no lugar do palco do relatório da referência: mesma moldura em largura total que cresce com a rolagem
 * (recuo 30/32/52px → 0) e o texto centralizado. Ao redor, um mosaico de imagens reais de domínio público
 * (Haeckel, Blossfeldt, Nova Reperta; créditos em public/syntropic/editorial/creditos.json).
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
        <div ref={stageRef} className="absolute inset-y-0 overflow-hidden bg-[var(--s-soft-gray)]" aria-hidden>
          {/* mosaico de material de arquivo ao redor do texto, como a colagem do palco da referência (peças entram em sequência, sem loop) */}
          <div className="s-mosaico">
            {palco.map((src, i) => (
              <div key={src} className={`s-peca s-peca-${i + 1}`} style={{ animationDelay: `${200 + i * 160}ms` }}>
                <Image src={src} alt="" fill sizes="(min-width: 768px) 18vw, 34vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="relative grid h-full min-h-[calc(100svh-84px-64px)] w-full place-items-center py-16 md:min-h-0 md:py-12">
          <div className="a-pbr-copy s-palco-texto flex flex-col items-center text-center">
            <h2 id="sintropia-title" className="a-h2-display w-full">{sintropia.titulo}</h2>
            <p className="mt-4 max-w-[520px] text-[var(--s-dark)]">{sintropia.texto}</p>
            <SiteLink to={heroCta} className="s-botao-escuro mt-6">{heroCta.label}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
