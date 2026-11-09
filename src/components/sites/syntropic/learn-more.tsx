"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { CarouselControls } from "./carousel-controls";
import { learnMore } from "@/config/links";

/**
 * "Conheça": grade de 4 colunas a partir de 1280px; abaixo disso, carrossel (mesma mecânica da referência).
 * Imagem 4:5 em sangria (cover), igual à referência; a arte editorial é composta para esse formato.
 */
export function LearnMore() {
  const [slide, setSlide] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const last = learnMore.length - 1;
  const go = (i: number) => setSlide(Math.max(0, Math.min(last, i)));

  return (
    <section data-acento="#D97757" className="mt-8 overflow-x-clip bg-[var(--color-gray-050)] pb-12 xl:pb-24">
      <div className="a-container">
        <h2 className="a-meta flex items-center border-y border-[var(--color-gray-250)] py-4 font-bold">Como pensamos</h2>
        <ul
          className="a-learn-track -ml-4 mt-8 flex touch-pan-y xl:transform-none"
          style={{ "--i": slide } as React.CSSProperties}
          onPointerDown={(e) => { if (e.pointerType !== "mouse") drag.current = { x: e.clientX, id: e.pointerId }; }}
          onPointerUp={(e) => { const d = drag.current; drag.current = null; if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 40) go(slide + (dx < 0 ? 1 : -1)); }}
        >
          {learnMore.map((c, i) => (
            <li key={c.title} className="a-card a-learn-slide relative shrink-0 pl-4" data-index={i}>
              <div className="a-meta relative z-20 flex h-9 items-center justify-between gap-4 text-[var(--s-texto-2)]">
                <span>{c.category.label}</span>
                {c.image && c.estado === "estudo-em-revisao" && <span className="s-estado">estudo em revisão</span>}
              </div>
              {/* 4:5 em sangria, como na referência; as imagens editoriais vêm do Codex (issue #59) */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--s-soft-gray)]">
                {c.image ? <Image src={c.image} alt={c.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 42vw, 75vw" className="object-cover" />
                  : <span className="s-reservado">imagem editorial em produção</span>}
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
