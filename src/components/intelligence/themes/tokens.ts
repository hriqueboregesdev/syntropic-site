/**
 * Syntropic Intelligence · tokens de design.
 *
 * As sete cores oficiais da Syntropic Studio (manual v4.1) e os derivados usados
 * na interface. Derivados são misturas das cores oficiais entre si, nunca cores novas.
 */
export const palette = {
  clay: "#D97757",
  ivory: "#FAF9F5",
  dark: "#141413",
  gray: "#B0AEA5",
  softGray: "#E8E6DC",
  blue: "#6A9BCC",
  olive: "#788C5D",
} as const;

/** Derivados (Dark ↔ Ivory ↔ Gray e Clay escurecido para texto sobre Ivory, manual §5). */
export const derived = {
  dark900: "#0E0E0D",
  dark800: "#1B1B19",
  dark700: "#22221F",
  dark600: "#2B2B28",
  dark500: "#3A3935",
  gray700: "#6E6C66",
  gray300: "#CFCDC4",
  ivory200: "#F2F0E8",
  clay700: "#A5462B",
  clay300: "#E8A68F",
} as const;

export type ThemeName = "dark" | "light";

/** Curvas de movimento usadas no filme e na interface. */
export const easing = {
  /** entrada de texto e elementos (direção audiovisual §6) */
  out: [0.16, 1, 0.3, 1] as const,
  /** aproximação lenta da câmera */
  camera: [0.33, 0, 0.67, 1] as const,
  /** transformação entre estados */
  inOut: [0.65, 0, 0.35, 1] as const,
  /** saída discreta */
  in: [0.55, 0, 1, 0.45] as const,
};

export const cssEasing = {
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  camera: "cubic-bezier(0.33, 0, 0.67, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
};
