import type { CSSProperties } from "react";
import { ease, mix, type EaseFn } from "../../../src/components/intelligence/animations/motion";
import { HEIGHT, WIDTH } from "./constants";

/**
 * Câmera simulada: um ponto de foco (x, y) no espaço do mundo e uma escala.
 * Entre dois quadros-chave, interpolação com a curva de câmera (sem movimentos aleatórios).
 */
export type CameraKey = { f: number; x: number; y: number; s: number; ease?: EaseFn };

export function cameraAt(frame: number, keys: CameraKey[]) {
  if (frame <= keys[0].f) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (frame <= b.f) {
      const p = (b.ease ?? ease.inOut)((frame - a.f) / (b.f - a.f));
      return { f: frame, x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), s: mix(a.s, b.s, p) };
    }
  }
  return keys[keys.length - 1];
}

/** Transformação do mundo para que o foco fique no centro do quadro 1080×1920. */
export function cameraStyle(cam: { x: number; y: number; s: number }): CSSProperties {
  const tx = WIDTH / 2 - cam.x * cam.s;
  const ty = HEIGHT / 2 - cam.y * cam.s;
  return {
    position: "absolute",
    left: 0,
    top: 0,
    transformOrigin: "0 0",
    transform: `translate3d(${tx.toFixed(3)}px, ${ty.toFixed(3)}px, 0) scale(${cam.s.toFixed(5)})`,
  };
}

/**
 * Câmera fluida: curva de Catmull-Rom pelos quadros-chave (velocidade contínua, sem paradas
 * entre um movimento e outro). Chaves com `hold` mantêm velocidade zero naquele ponto.
 */
export function cameraSmooth(frame: number, keys: (CameraKey & { hold?: boolean })[]) {
  if (frame <= keys[0].f) return keys[0];
  const last = keys[keys.length - 1];
  if (frame >= last.f) return last;
  let i = 0;
  while (i < keys.length - 2 && frame > keys[i + 1].f) i++;
  const k0 = keys[i - 1], k1 = keys[i], k2 = keys[i + 1], k3 = keys[i + 2];
  const dt = k2.f - k1.f;
  const u = (frame - k1.f) / dt;
  const h00 = 2 * u ** 3 - 3 * u ** 2 + 1, h10 = u ** 3 - 2 * u ** 2 + u, h01 = -2 * u ** 3 + 3 * u ** 2, h11 = u ** 3 - u ** 2;
  const tangent = (prev: CameraKey | undefined, cur: CameraKey & { hold?: boolean }, next: CameraKey | undefined, key: "x" | "y" | "s") => {
    if (cur.hold || !prev || !next) return 0;
    return ((next[key] - prev[key]) / (next.f - prev.f)) * dt;
  };
  const val = (key: "x" | "y" | "s") =>
    h00 * k1[key] + h10 * tangent(k0, k1, k2, key) * 0.85 + h01 * k2[key] + h11 * tangent(k1, k2, k3, key) * 0.85;
  return { f: frame, x: val("x"), y: val("y"), s: Math.max(0.9, val("s")) };
}
