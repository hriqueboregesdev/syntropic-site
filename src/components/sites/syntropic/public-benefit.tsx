"use client";

import { useEffect, useRef } from "react";
import { SiteLink } from "./site-link";
import Image from "next/image";
import { heroCta, localCta, palco, sintropia } from "@/config/links";

/**
 * Palco "Sintropia": moldura que cresce com a rolagem e 17 imagens, cada uma usada uma única vez, que se abrem do centro para as bordas.
 * A abertura é CSS ligado à rolagem (globals.css): não depende de JavaScript e não pisca ao atualizar a página.
 */
/* posição de cada peça: ≥768 grade 8×4 com o centro (colunas 3–6, linhas 2–3) livre; <768 grade 4×6 com as linhas 3–4 livres */
const POS_MD: [number, number][] = [[1, 1], [2, 1], [4, 1], [5, 1], [7, 1], [8, 1], [1, 2], [2, 2], [8, 2], [7, 3], [8, 3], [1, 4], [3, 4], [6, 4], [8, 4], [2, 3], [4, 4]];
const POS_SM: ([number, number] | null)[] = [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [3, 2], [4, 2], [1, 5], [2, 5], [4, 5], [1, 6], [2, 6], [3, 6], [4, 6], null, null, null];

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
    <section ref={sectionRef} className="s-palco bg-[var(--color-gray-050)] py-8 lg:py-12" aria-labelledby="sintropia-title">
      <div className="relative w-full md:aspect-video md:min-h-[506px]">
        <div ref={stageRef} className="s-palco-moldura absolute inset-y-0 overflow-hidden bg-[var(--s-soft-gray)]" aria-hidden>
                    <div className="s-mosaico">
            {palco.map((src, i) => {
              const [c, r] = POS_MD[i], m = POS_SM[i];
              const dxd = 4.5 - c, dyd = 2.5 - r, dxm = m ? 2.5 - m[0] : 0, dym = m ? 3.5 - m[1] : 0;
              return (
                <div key={src} className={`s-peca ${m ? "" : "s-peca-so-md"}`} style={{ "--c": c, "--r": r, "--mc": m?.[0] ?? 1, "--mr": m?.[1] ?? 1, "--dxd": dxd, "--dyd": dyd, "--dxm": dxm, "--dym": dym, "--dd": Math.max(Math.abs(dxd), Math.abs(dyd)), "--dm": Math.max(Math.abs(dxm), Math.abs(dym)) } as React.CSSProperties}>
                  <Image src={src} alt="" fill sizes="(min-width: 768px) 13vw, 25vw" className="object-cover" />
                </div>
              );
            })}
          </div>
        </div>
        <div className="relative grid h-full min-h-[calc(100svh-84px-64px)] w-full place-items-center py-16 md:min-h-0 md:py-12">
          <div className="a-pbr-copy s-palco-texto flex flex-col items-center text-center">
            <h2 id="sintropia-title" className="a-h2-display w-full">{sintropia.titulo}</h2>
            <p className="mt-4 max-w-[520px] text-[var(--s-dark)]">{sintropia.texto}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <SiteLink to={localCta} className="s-botao-escuro">{localCta.label}</SiteLink>
              <SiteLink to={heroCta} className="s-botao-contorno">{heroCta.label}</SiteLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
