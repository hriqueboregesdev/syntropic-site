"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { MoreChip } from "./more-chip";
import { CarouselControls } from "./carousel-controls";
import { learnMore } from "@/config/links";

/**
 * Learn more: grade de 4 colunas a partir de 1280px; abaixo disso, carrossel por transform
 * (1,33 card visível no mobile, 2,4 no tablet — larguras medidas no original) com contador mono.
 */
export function LearnMore() {
  const [slide, setSlide] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const last = learnMore.length - 1;
  const go = (i: number) => setSlide(Math.max(0, Math.min(last, i)));

  return (
    <section className="mt-8 overflow-x-clip bg-[var(--color-gray-050)] pb-12 xl:pb-24">
      <div className="a-container">
        <h2 className="a-meta flex items-center border-y border-[var(--color-gray-250)] py-4 font-bold">Learn more</h2>
        <ul
          className="a-learn-track -ml-4 mt-8 flex touch-pan-y xl:transform-none"
          style={{ "--i": slide } as React.CSSProperties}
          onPointerDown={(e) => { if (e.pointerType !== "mouse") drag.current = { x: e.clientX, id: e.pointerId }; }}
          onPointerUp={(e) => { const d = drag.current; drag.current = null; if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 40) go(slide + (dx < 0 ? 1 : -1)); }}
        >
          {learnMore.map((c, i) => (
            <li key={c.title} className="a-learn-slide shrink-0 pl-4" aria-hidden={undefined} data-index={i}>
              <div className="a-meta flex h-9 items-center gap-2 text-[var(--color-gray-600)]">
                <MoreChip label={c.title} />
                <SiteLink to={c.category} className="hover:underline">{c.category.label}</SiteLink>
              </div>
              <SiteLink to={c.link} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={`/sites/anthropic-com/images/${c.image}`} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 42vw, 75vw" priority={i === 0} className="object-cover" />
                </div>
                <h3 className="a-h3 mt-4 text-[#2f2e2c] transition-colors duration-200 ease-out group-hover:text-[var(--color-gray-500)]">{c.title}</h3>
                <p className="a-meta mt-2 text-[var(--color-gray-600)]">{c.body}</p>
              </SiteLink>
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
