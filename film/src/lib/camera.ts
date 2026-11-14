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
