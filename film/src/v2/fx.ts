import type { CSSProperties } from "react";
import { clamp, ease, mix, progress, type EaseFn } from "../../../src/components/intelligence/animations/motion";

/**
 * Linguagem de movimento da v2: tudo entra e sai "pelo foco" (desfoque + opacidade + deslocamento),
 * como na referência. Funções puras de quadro → estilo.
 */

/** Entrada pelo foco: de desfocado e deslocado para nítido. */
export function focusIn(p: number, opts: { blur?: number; x?: number; y?: number; scale?: number } = {}): CSSProperties {
  const { blur = 18, x = 0, y = 30, scale = 1 } = opts;
  const q = clamp(p);
  const b = (1 - q) * blur;
  return {
    opacity: clamp(q * 1.4),
    filter: b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined,
    transform: `translate(${((1 - q) * x).toFixed(2)}px, ${((1 - q) * y).toFixed(2)}px) scale(${mix(scale, 1, q).toFixed(4)})`,
  };
}

/** Saída pelo foco: de nítido para desfocado. */
export function focusOut(p: number, opts: { blur?: number; x?: number; y?: number; scale?: number } = {}): CSSProperties {
  const { blur = 22, x = 0, y = -20, scale = 1 } = opts;
  const q = clamp(p);
  const b = q * blur;
  return {
    opacity: 1 - q,
    filter: b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined,
    transform: `translate(${(q * x).toFixed(2)}px, ${(q * y).toFixed(2)}px) scale(${mix(1, scale, q).toFixed(4)})`,
  };
}

/** Combina entrada e saída em um único estilo (entrada [a,b], saída [c,d]). */
export function inOut(f: number, a: number, b: number, c: number, d: number, inOpts = {}, outOpts = {}, inEase: EaseFn = ease.out): CSSProperties {
  if (f < c) return focusIn(progress(f, a, b, inEase), inOpts);
  return focusOut(progress(f, c, d, ease.inOut), outOpts);
}

/** Desfoque de movimento aproximado a partir da velocidade (px por quadro). */
export const motionBlur = (velocity: number, k = 0.35, max = 26) => Math.min(max, Math.abs(velocity) * k);

/** Velocidade de uma função de posição no quadro f (diferença central). */
export const velocity = (fn: (f: number) => number, f: number) => (fn(f + 0.5) - fn(f - 0.5));

/** Oscilação lenta e contínua (para luzes que nunca param). */
export const drift = (f: number, period: number, amp: number, phase = 0) => Math.sin((f / period) * Math.PI * 2 + phase) * amp;
