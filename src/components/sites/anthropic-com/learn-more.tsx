"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { CarouselControls } from "./carousel-controls";
import { learnMore } from "@/config/links";

/**
 * "Conheça": grade de 4 colunas a partir de 1280px; abaixo disso, carrossel (mesma mecânica da referência).
 * A arte do catálogo entra inteira: caixa 1:1 Ivory, contain, sem crop (a referência usava 4:5 com cover).
 */
export function LearnMore() {
  const [slide, setSlide] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const last = learnMore.length - 1;
  const go = (i: number) => setSlide(Math.max(0, Math.min(last, i)));

  return (
    <section className="mt-8 overflow-x-clip bg-[var(--color-gray-050)] pb-12 xl:pb-24">
      <div className="a-container">
        <h2 className="a-meta flex items-center border-y border-[var(--color-gray-250)] py-4 font-bold">Conheça</h2>
        <ul
          className="a-learn-track -ml-4 mt-8 flex touch-pan-y xl:transform-none"
          style={{ "--i": slide } as React.CSSProperties}
          onPointerDown={(e) => { if (e.pointerType !== "mouse") drag.current = { x: e.clientX, id: e.pointerId }; }}
          onPointerUp={(e) => { const d = drag.current; drag.current = null; if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 40) go(slide + (dx < 0 ? 1 : -1)); }}
        >
          {learnMore.map((c, i) => (
            <li key={c.title} className="a-card a-learn-slide relative shrink-0 pl-4" data-index={i}>
              <div className="a-meta relative z-20 flex h-9 items-center gap-4 text-[var(--s-texto-2)]">
                <SiteLink to={c.category} className="hover:underline">{c.category.label}</SiteLink>
              </div>
              <div className="relative aspect-square bg-[var(--s-ivory)]">
                <Image src={c.image} alt={c.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 42vw, 75vw" className="object-contain" />
                {c.estado !== "referencia-aprovada" && <span className="s-estado">estudo em revisão</span>}
              </div>
              <h3 className="a-h3 a-card-title mt-4 text-[#2f2e2c]"><SiteLink to={c.link} className="a-card-link">{c.title}</SiteLink></h3>
              <p className="a-meta a-card-desc mt-2 text-[var(--s-texto-2)]">{c.body}</p>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-14 md:w-[190px] xl:hidden">
          <CarouselControls index={slide} count={learnMore.length} onPrev={() => go(slide - 1)} onNext={() => go(slide + 1)} />
        </div>
      </div>
    </section>
  );
}
