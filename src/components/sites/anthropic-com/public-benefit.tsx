"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { Pause, Play } from "./icons";
import { heroCta } from "@/config/links";
import { createCollage } from "./collage/engine";

const BASE = "/sites/anthropic-com/images";
const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => (img.decode ? img.decode().catch(() => undefined) : Promise.resolve()).then(() => resolve(img));
    img.onerror = reject;
    img.src = src;
  });

export function PublicBenefit() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ReturnType<typeof createCollage> | null>(null);
  const [cued, setCued] = useState(false);
  const [playing, setPlaying] = useState(true);

  // largura do palco cresce com o scroll (inset → 100%); curva estimada, ver docs 05
  useEffect(() => {
    const section = sectionRef.current, stage = stageRef.current;
    if (!section || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTop = section.getBoundingClientRect().top + window.scrollY;
    // inset inicial medido: 30px (<768), 32px (768–1279), 52px (≥1280)
    const maxInset = () => (window.innerWidth >= 1280 ? 52 : window.innerWidth >= 768 ? 32 : 30);
    let target = 0, cur = 0, raf = 0;
    const measure = () => {
      const top = section.getBoundingClientRect().top;
      const end = window.innerHeight * 0.25;
      // só cresce: no original, após rolar e voltar ao topo o palco segue em largura total
      // (medido 2× por scripts/compare.mjs, com 0,6s e 2,5s de espera)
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // ?collage=final|<segundos> congela o collage (comparação visual estática)
    const q = new URLSearchParams(window.location.search).get("collage");
    const freezeAt = q === "final" ? 12.6 : q !== null && !Number.isNaN(Number(q)) ? Number(q) : undefined;
    const cs = getComputedStyle(canvas);
    const fonts = { sans: cs.getPropertyValue("--anthropic-sans").trim() || "system-ui", serif: cs.getPropertyValue("--anthropic-serif").trim() || "Georgia, serif" };
    Promise.all([
      loadImage(`${BASE}/tiles.webp`), loadImage(`${BASE}/heroes.webp`),
      document.fonts.load(`400 48px ${fonts.serif}`).catch(() => []), document.fonts.load(`400 20px ${fonts.sans}`).catch(() => []),
    ]).then(([tiles, heroes]) => {
      if (cancelled) return;
      engineRef.current = createCollage({
        canvas, tiles, heroes, fonts, reducedMotion: reduce, freezeAt,
        getClearRect: () => { const r = copyRef.current?.firstElementChild?.getBoundingClientRect(); return { w: r?.width ?? 520, h: r?.height ?? 282 }; },
        onCue: () => setCued(true),
      });
      setPlaying(!reduce && freezeAt === undefined);
    }).catch(() => setCued(true));
    return () => { cancelled = true; engineRef.current?.destroy(); engineRef.current = null; };
  }, []);

  const toggle = useCallback(() => {
    const e = engineRef.current; if (!e) return;
    if (e.isPlaying()) { e.pause(); setPlaying(false); } else { e.play(); setPlaying(true); }
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--color-gray-050)] py-8 lg:py-12" aria-labelledby="pbr-title">
      {/* moldura em largura total: 16:9 a partir de 768px, mínimo 506px (medido em 768×1024); o palco interno recua com o scroll */}
      <div className="relative grid h-[calc(100svh-84px)] w-full place-items-center md:aspect-video md:h-auto md:min-h-[506px]">
      <div ref={stageRef} className="absolute inset-y-0 overflow-hidden bg-[var(--color-gray-100)]">
        <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden />
        <button type="button" onClick={toggle} aria-label={playing ? "Pause animation" : "Play animation"} className="absolute bottom-9 right-4 z-10 grid size-9 place-items-center rounded-lg border border-[var(--color-gray-200)] bg-[var(--color-gray-100)] text-[var(--color-gray-700)] transition-colors duration-200 hover:bg-[var(--color-gray-200)] md:right-12">
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
      </div>
        <div ref={copyRef} className="pointer-events-none relative flex w-full justify-center md:py-12">
          {/* largura medida: 6 colunas (≥1280), 8 colunas (768–1279), 100vw − 96px (mobile) */}
          <div className={`a-pbr-copy pointer-events-auto flex flex-col items-center text-center transition-opacity duration-[800ms] ${cued ? "opacity-100" : "opacity-0"}`}>
            <h2 id="pbr-title" className="a-h2-display w-full">2026 Public Benefit Report</h2>
            <p className="mt-4 max-w-[520px] text-[var(--color-gray-600)]">
              Anthropic is a Public Benefit Corporation (PBC), a designation that requires us to balance the financial interests of shareholders with the benefit to the broader public. This report takes stock of what we are doing to serve the public benefit, and of the work ahead.
            </p>
            <SiteLink to={heroCta} className="mt-4 inline-flex h-9 items-center rounded-full bg-[var(--color-gray-950)] px-5 text-[var(--color-gray-050)] transition-colors hover:bg-[var(--color-gray-750)]">Learn more</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
