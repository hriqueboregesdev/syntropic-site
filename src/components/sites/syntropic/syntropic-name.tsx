"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * "Syntropic Studio" ↔ "S/" no lugar de "ANTHROP\C" ↔ "A\" (mecânica do vídeo 1, analisado a 12 fps em 2026-11-07).
 * Tipografia da página no ar da Syntropic (.marca-nome): Newsreader 500, fonte oficial.
 *  - Começa inteiro (sem animação ao carregar).
 *  - Recolher (rolar para baixo): as letras somem rápido (120ms) enquanto o "S" e a "/" deslizam
 *    um em direção ao outro até formar "S/" centralizado (350ms).
 *  - Abrir (rolar para cima): caminho inverso — "S" e "/" se afastam primeiro; depois as letras
 *    reaparecem entre eles, cinza e então escuras; a "/" some no espaço entre as palavras.
 *  - "mark-left": só "S/" à esquerda (telas < 1024px, como o "A\" do original).
 * Sem movimento com prefers-reduced-motion.
 */
export type SyntropicNameMode = "full" | "mark" | "mark-left";

const NAME = "Syntropic Studio";
const SLASH_GAP = 1; // px entre o S e a barra no "S/"

type Geo = { sShift: number; slashFull: number; slashMark: number };

/** esquerda: no "S/" recolhido, encosta à esquerda da caixa (topo do celular) em vez de centralizar. */
export function SyntropicName({ mode, className = "", dark, esquerda = false }: { mode: SyntropicNameMode; className?: string; dark?: boolean; esquerda?: boolean }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const sRef = useRef<HTMLSpanElement>(null);
  const gapRef = useRef<HTMLSpanElement>(null);
  const slashRef = useRef<HTMLSpanElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const box = boxRef.current, s = sRef.current, gap = gapRef.current, slash = slashRef.current;
    if (!box || !s || !gap || !slash) return;
    const measure = () => {
      const sw = s.offsetWidth, slw = slash.offsetWidth;
      const markLeft = esquerda ? 0 : box.offsetWidth / 2 - (sw + SLASH_GAP + slw) / 2; // "S/" centralizado (ou à esquerda) na caixa do nome
      setGeo({
        sShift: markLeft - s.offsetLeft,
        slashFull: gap.offsetLeft + gap.offsetWidth / 2 - slw / 2,
        slashMark: markLeft + sw + SLASH_GAP,
      });
    };
    measure();
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    document.fonts?.ready.then(measure).catch(() => {});
    const ro = new ResizeObserver(measure); ro.observe(box);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [esquerda]);

  const ink = dark ? "var(--color-gray-050)" : "var(--color-gray-950)";
  const ghost = dark ? "var(--color-gray-600)" : "var(--color-gray-400)";
  if (mode === "mark-left") {
    return <span aria-hidden className={`s-name ${className}`} style={{ color: ink }}>S<span className="s-name-barra inline-block" style={{ marginLeft: SLASH_GAP }}>/</span></span>;
  }
  const full = mode === "full";
  const chars = NAME.slice(1).split("");
  return (
    <span
      ref={boxRef} aria-hidden data-mode={mode} data-ready={ready || undefined}
      className={`s-name relative inline-flex whitespace-pre ${full ? "is-full" : "is-mark"} ${className}`}
      style={{ visibility: geo ? undefined : "hidden", color: ink }}
    >
      <span ref={sRef} className="s-name-move inline-block" style={{ transform: `translateX(${full ? 0 : geo?.sShift ?? 0}px)` }}>{NAME[0]}</span>
      {chars.map((ch, i) => (
        <span
          key={i} ref={ch === " " ? gapRef : undefined}
          className="s-name-letter inline-block"
          style={{ color: full ? ink : ghost, opacity: full ? 1 : 0 }}
        >{ch === " " ? " " : ch}</span>
      ))}
      <span
        ref={slashRef} className="s-name-move s-name-slash absolute left-0 top-0 inline-block"
        style={{ transform: `translateX(${geo ? (full ? geo.slashFull : geo.slashMark) : 0}px)`, opacity: full ? 0 : 1 }}
      ><span className="s-name-barra inline-block">/</span></span>
    </span>
  );
}
