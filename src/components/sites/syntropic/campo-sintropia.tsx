"use client";

import { useEffect, useRef, type RefObject } from "react";

function rnd(seed: number) { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); }
const suave = (t: number) => t * t * (3 - 2 * t);

/**
 * Assinatura visual do estúdio: pontos dispersos que se organizam em malha.
 * - `alvo`: acompanha a rolagem de uma seção presa na tela.
 * - `progresso`: valor de 0 a 1 controlado por fora (diagnóstico).
 * - sem nenhum dos dois: organiza-se sozinho quando entra na tela.
 */
export function CampoSintropia({ alvo, progresso, cor = "#FAF9F5", colunas = 15, className = "", aoMudar }: { alvo?: RefObject<HTMLElement | null>; progresso?: number; cor?: string; colunas?: number; className?: string; aoMudar?: (p: number) => void }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const meta = useRef(progresso ?? 0);
  useEffect(() => { if (progresso !== undefined) meta.current = progresso; }, [progresso]);

  useEffect(() => {
    const c = tela.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const pontos = Array.from({ length: colunas * colunas }, (_, i) => ({
      gx: (i % colunas) / (colunas - 1), gy: Math.floor(i / colunas) / (colunas - 1),
      x: rnd(i + 1), y: rnd(i + 500), atraso: rnd(i + 900) * .3, clay: rnd(i + 1300) < .06,
    }));
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lado = 0, atual = reduz ? 1 : 0, raf = 0, aviso = -1;
    if (reduz) meta.current = 1;
    const rgb = cor === "#141413" ? "20,20,19" : "250,249,245";
    const escala = Math.max(.55, Math.min(1, 15 / colunas));
    const desenha = () => {
      raf = 0;
      atual += (meta.current - atual) * (alvo ? 1 : .05);
      if (Math.abs(meta.current - atual) < .002) atual = meta.current;
      ctx.clearRect(0, 0, lado, lado);
      const m = lado * .08, u = lado - 2 * m;
      const pos = (pt: (typeof pontos)[number]) => {
        const t = suave(Math.max(0, Math.min(1, (atual - pt.atraso) / .7)));
        return [m + u * (pt.x + (pt.gx - pt.x) * t), m + u * (pt.y + (pt.gy - pt.y) * t)];
      };
      const fios = Math.max(0, (atual - .8) / .2);
      if (fios > 0) {
        ctx.strokeStyle = `rgba(${rgb},${fios * .22})`; ctx.lineWidth = 1; ctx.beginPath();
        pontos.forEach((pt, i) => {
          const [x, y] = pos(pt);
          if ((i + 1) % colunas) { const [a, b] = pos(pontos[i + 1]); ctx.moveTo(x, y); ctx.lineTo(a, b); }
          if (i + colunas < pontos.length) { const [a, b] = pos(pontos[i + colunas]); ctx.moveTo(x, y); ctx.lineTo(a, b); }
        });
        ctx.stroke();
      }
      const raio = Math.max(1.2, lado / 260) * escala;
      pontos.forEach((pt) => {
        const [x, y] = pos(pt);
        ctx.fillStyle = pt.clay ? "#D97757" : cor;
        ctx.beginPath(); ctx.arc(x, y, pt.clay ? raio * 1.7 : raio, 0, Math.PI * 2); ctx.fill();
      });
      const marca = Math.round(atual * 20);
      if (aoMudar && marca !== aviso) { aviso = marca; aoMudar(atual); }
      if (atual !== meta.current) raf = requestAnimationFrame(desenha);
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(desenha); };
    const ajusta = () => {
      lado = c.clientWidth;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = c.height = Math.round(lado * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pede();
    };
    const rola = () => {
      const s = alvo?.current;
      if (!s || reduz) return;
      const r = s.getBoundingClientRect();
      meta.current = Math.max(0, Math.min(1, (84 - r.top) / Math.max(1, r.height - (window.innerHeight - 84))));
      pede();
    };
    const ro = new ResizeObserver(ajusta); ro.observe(c);
    ajusta();
    let io: IntersectionObserver | undefined;
    if (alvo) { rola(); window.addEventListener("scroll", rola, { passive: true }); }
    else if (progresso === undefined && !reduz) {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { meta.current = 1; pede(); } }, { threshold: .4 });
      io.observe(c);
    }
    const intervalo = progresso !== undefined ? window.setInterval(() => { if (meta.current !== atual) pede(); }, 120) : 0;
    return () => { ro.disconnect(); io?.disconnect(); window.removeEventListener("scroll", rola); window.clearInterval(intervalo); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alvo, cor, colunas]);

  return <canvas ref={tela} aria-hidden className={className} />;
}
