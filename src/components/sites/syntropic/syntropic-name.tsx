"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * Nome "Syntropic Studio" no lugar do wordmark do original, com a mesma mecânica (vídeo 1, 2026-11-07).
 * Tipografia igual à da página no ar da Syntropic (.marca-nome): Sora 800, 20px, letter-spacing −0,03em, line-height 1,
 * com o mesmo arquivo de fonte do repositório da empresa.
 *  - "full": nome inteiro (como ANTHROP\C);
 *  - "mark": só o "S", centralizado (como o A\ ao rolar): as outras letras saem em cascata e o S desliza ao centro;
 *  - "mark-left": só o "S" à esquerda (telas < 1024px).
 * Ao reaparecer, as letras entram em cascata, primeiro cinza e depois escuras. Sem movimento com prefers-reduced-motion.
 */
export type SyntropicNameMode = "full" | "mark" | "mark-left";

const NAME = "Syntropic Studio";

export function SyntropicName({ mode, className = "", dark }: { mode: SyntropicNameMode; className?: string; dark?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shift, setShift] = useState<number | null>(null);
  // só mostra (e só liga as transições) depois da 1ª medição, para o S não "viajar" da esquerda ao carregar
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const box = ref.current; if (!box) return;
    const measure = () => {
      const first = box.firstElementChild as HTMLElement | null; if (!first) return;
      setShift(box.offsetWidth / 2 - (first.offsetLeft + first.offsetWidth / 2));
    };
    measure();
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    document.fonts?.ready.then(measure).catch(() => {});
    const ro = new ResizeObserver(measure); ro.observe(box);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const ink = dark ? "var(--color-gray-050)" : "var(--color-gray-950)";
  const ghost = dark ? "var(--color-gray-600)" : "var(--color-gray-400)";
  if (mode === "mark-left") {
    return <span aria-hidden className={`s-name ${className}`} style={{ color: ink }}>S</span>;
  }
  const full = mode === "full";
  // espaço como NBSP: dentro de inline-block um espaço comum colapsa
  const rest = NAME.slice(1).split("").map((c) => (c === " " ? "\u00a0" : c));
  return (
    <span ref={ref} aria-hidden data-mode={mode} className={`s-name relative inline-flex whitespace-pre ${className}`} data-ready={ready || undefined} style={{ visibility: ready ? undefined : "hidden" }}>
      <span className="s-name-first inline-block" style={{ color: ink, transform: `translateX(${full ? 0 : shift ?? 0}px)` }}>{NAME[0]}</span>
      {rest.map((ch, i) => (
        <span
          key={i} className="s-name-letter inline-block"
          style={{
            color: full ? ink : ghost,
            opacity: full ? 1 : 0,
            transitionDelay: full ? `${80 + i * 35}ms, ${380 + i * 35}ms` : `${(rest.length - 1 - i) * 18}ms, 0ms`,
          }}
        >{ch}</span>
      ))}
    </span>
  );
}
