import type { CSSProperties } from "react";
import { easing } from "../themes/tokens";

/**
 * Funções de movimento puras (sem dependência de Remotion ou do navegador),
 * usadas pelo filme quadro a quadro e pelos componentes que aceitam progresso.
 */

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Curva cúbica de Bézier, como em CSS. Retorna uma função t → valor. */
export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - x;
      const d = dx(t);
      if (Math.abs(err) < 1e-6) break;
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    t = clamp(t);
    return sy(t);
  };
}

export const ease = {
  out: bezier(...easing.out),
  camera: bezier(...easing.camera),
  inOut: bezier(...easing.inOut),
  in: bezier(...easing.in),
  linear: (t: number) => t,
};

export type EaseFn = (t: number) => number;

/** Progresso 0→1 entre dois quadros (ou instantes), com curva. */
export function progress(t: number, start: number, end: number, fn: EaseFn = ease.out) {
  if (end <= start) return t >= end ? 1 : 0;
  return fn(clamp((t - start) / (end - start)));
}

/** Interpolação linear simples. */
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/**
 * Entrada padrão: opacidade + deslocamento mínimo (em em). Sem progresso → estado final.
 * Ex.: <div style={rise(p)}>.
 */
export function rise(p: number | undefined, distance = 0.6, scaleFrom = 1): CSSProperties | undefined {
  if (p === undefined) return undefined;
  const y = (1 - p) * distance;
  const s = mix(scaleFrom, 1, p);
  return {
    opacity: p,
    transform: `translate3d(0, ${y.toFixed(4)}em, 0)${s !== 1 ? ` scale(${s.toFixed(4)})` : ""}`,
    willChange: "opacity, transform",
  };
}

/** Só opacidade. */
export const fade = (p: number | undefined): CSSProperties | undefined => (p === undefined ? undefined : { opacity: p });

/** Texto parcialmente digitado (por caracteres), sem cortar no meio de um grafema composto. */
export function typed(text: string, p: number) {
  const chars = Array.from(text);
  return chars.slice(0, Math.round(clamp(p) * chars.length)).join("");
}
