"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * Nome no cabeçalho: "SYNTROPIC" ↔ "S\" (Sora Extra Bold, sem serifa).
 * O I do nome é a própria barra: ao recolher ele se inclina e desliza até o S; ao abrir, volta a ser o I.
 *  - Começa inteiro, sem animação ao carregar.
 *  - Recolher: as letras ficam cinza e somem (120ms) enquanto o S e o I formam "S\" (350ms).
 *  - Abrir: S e barra se afastam e o I se endireita; depois as letras reaparecem, cinza e então escuras.
 *  - "mark-left": só "S\" à esquerda.
 * Sem movimento com prefers-reduced-motion.
 */
export type SyntropicNameMode = "full" | "mark" | "mark-left";

const ANTES = "YNTROP";
const DEPOIS = "C";
const INCLINA = "skewX(24deg)";
const RETO = "skewX(0deg)";
const FOLGA = 0; // px entre a caixa do S e a da barra inclinada: em 0 a barra encaixa na curva do S, com um fio de respiro (pedido do Henrique, 10/11/2026)

type Geo = { sShift: number; barraShift: number };

/** esquerda: no "S\" recolhido, encosta à esquerda da caixa (topo do celular) em vez de centralizar. */
export function SyntropicName({ mode, className = "", dark, esquerda = false }: { mode: SyntropicNameMode; className?: string; dark?: boolean; esquerda?: boolean }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const sRef = useRef<HTMLSpanElement>(null);
  const barraRef = useRef<HTMLSpanElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const box = boxRef.current, s = sRef.current, barra = barraRef.current;
    if (!box || !s || !barra) return;
    const measure = () => {
      const sw = s.offsetWidth, bw = barra.offsetWidth;
      const inicio = esquerda ? 0 : box.offsetWidth / 2 - (sw + FOLGA + bw) / 2;
      setGeo({ sShift: inicio - s.offsetLeft, barraShift: inicio + sw + FOLGA - barra.offsetLeft });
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
    return <span aria-hidden className={`s-name ${className}`} style={{ color: ink }}>S<span className="inline-block" style={{ marginLeft: FOLGA, transform: INCLINA }}>I</span></span>;
  }
  const full = mode === "full";
  const letras = (texto: string) => [...texto].map((ch, i) => (
    <span key={i} className="s-name-letter" style={{ color: full ? ink : ghost, opacity: full ? 1 : 0 }}>{ch}</span>
  ));
  return (
    <span
      ref={boxRef} aria-hidden data-mode={mode} data-ready={ready || undefined}
      className={`s-name relative inline-block whitespace-pre ${full ? "is-full" : "is-mark"} ${className}`}
      style={{ visibility: geo || full ? undefined : "hidden", color: ink }}
    >
      <span ref={sRef} className="s-name-move inline-block" style={{ transform: `translateX(${full ? 0 : geo?.sShift ?? 0}px)` }}>S</span>
      {letras(ANTES)}
      <span ref={barraRef} className="s-name-move inline-block" style={{ transform: `translateX(${full ? 0 : geo?.barraShift ?? 0}px) ${full ? RETO : INCLINA}` }}>I</span>
      {letras(DEPOIS)}
    </span>
  );
}
