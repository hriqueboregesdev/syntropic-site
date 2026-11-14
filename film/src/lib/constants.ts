/** Formato do filme: 1080×1920 (9:16), 30 fps, 22 s = 660 quadros. */
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const FPS = 30;
export const DURATION = 660;

/** Cenas (quadros globais, como no storyboard). */
export const SCENES = {
  brand: [0, 89],
  interface: [90, 179],
  interaction: [180, 269],
  transition: [270, 359],
  thinking: [360, 449],
  building: [450, 569],
  signature: [570, 659],
} as const;

/** Área segura para celular: nada essencial fora destas margens. */
export const SAFE = { top: 220, bottom: 1700, left: 72, right: 1008 };
