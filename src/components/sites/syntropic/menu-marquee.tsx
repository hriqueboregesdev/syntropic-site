"use client";

import { ComMarca } from "./com-marca";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { SiteLink } from "./site-link";
import { menuNews, type MenuNewsItem } from "@/config/links";

const GAP = 64;
const START_Y = 248;

export function NewsCard({ item, hidden }: { item: MenuNewsItem; hidden?: boolean }) {
  return (
    <SiteLink to={item.link} tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined} className="group block w-[294px] px-px pb-[17px] pt-3 md:w-[308px]">
      <span className="a-meta flex gap-x-4 text-[var(--color-gray-500)]">
        {item.category && <span>{item.category.label}</span>}
        <span>{item.date}</span>
      </span>
      <span className="relative mt-[13px] block aspect-square w-full overflow-hidden bg-[var(--color-gray-800)]">
        {item.image && <Image src={item.image} alt="" fill sizes="306px" className="object-cover" />}
      </span>
      <span className="mt-4 block text-[16.3725px] font-bold leading-[21.2843px] text-[var(--color-gray-050)]"><ComMarca texto={item.title} /></span>
    </SiteLink>
  );
}

/** Coluna de notícias do menu (desktop): loop infinito vertical movido pela roda do mouse sobre a coluna. */
export function MenuMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const state = useRef({ target: 0, current: 0, raf: 0 });

  useEffect(() => {
    const track = trackRef.current, copy = copyRef.current;
    if (!track || !copy) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = state.current;
    const loop = () => copy.getBoundingClientRect().height;
    const apply = () => {
      const L = loop(); if (!L) return;
      const off = ((s.current % L) + L) % L;
      track.style.transform = `translate3d(0, ${START_Y - L - off}px, 0)`;
    };
    const tick = () => {
      s.current += (s.target - s.current) * (reduce ? 1 : 0.18);
      if (Math.abs(s.target - s.current) < 0.2) s.current = s.target;
      apply();
      s.raf = s.current !== s.target ? requestAnimationFrame(tick) : 0;
    };
    const onWheel = (e: WheelEvent) => { e.preventDefault(); s.target += e.deltaY; if (!s.raf) s.raf = requestAnimationFrame(tick); };
    const host = track.parentElement as HTMLElement;
    host.addEventListener("wheel", onWheel, { passive: false });
    apply();
    return () => { host.removeEventListener("wheel", onWheel); cancelAnimationFrame(s.raf); };
  }, []);

  return (
    <section className="absolute inset-y-0 left-[var(--grid-margin)] hidden w-[calc(50%-var(--grid-margin))] overflow-hidden md:block" aria-label="Latest news">
      <div ref={trackRef} className="will-change-transform">
        {[0, 1, 2].map((copyIndex) => (
          <div key={copyIndex} ref={copyIndex === 0 ? copyRef : undefined} className="flex flex-col" style={{ gap: GAP, paddingBottom: GAP }}>
            {menuNews.map((n) => (<NewsCard key={n.link.id} item={n} hidden={copyIndex !== 1} />))}
          </div>
        ))}
      </div>
    </section>
  );
}
