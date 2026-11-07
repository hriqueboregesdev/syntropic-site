/** Dados do collage "2026 Public Benefit Report" (capturados da home em 2026-11-02). */
export interface FeaturedSlide {
  hold: number;
  title: string;
  pillar: string;
  category: string;
  /** recorte [x, y, w, h] em heroes.webp (2560×1920) */
  crop: [number, number, number, number];
}

export const featuredSlides: FeaturedSlide[] = [
  { hold: 0.5, title: "Mapping the mind of a large language model", pillar: "Pillar 1", category: "Technical safety", crop: [1920, 0, 640, 640] },
  { hold: 0.45, title: "Claude is a space to think", pillar: "Pillar 4", category: "Prosperity and flourishing", crop: [640, 1280, 640, 640] },
  { hold: 0.4, title: "Expanding Project Glasswing", pillar: "Pillar 3", category: "Democracy and stability", crop: [1280, 0, 640, 640] },
  { hold: 0.36, title: "Economic Futures Research Fund agenda", pillar: "Pillar 4", category: "Prosperity and flourishing", crop: [640, 0, 640, 640] },
  { hold: 0.34, title: "Responsible Scaling Policy", pillar: "Pillar 2", category: "Safety in law", crop: [1280, 640, 640, 640] },
  { hold: 0.32, title: "Natural language autoencoders", pillar: "Pillar 1", category: "Technical safety", crop: [0, 640, 640, 640] },
  { hold: 0.32, title: "AI for Science program", pillar: "Pillar 5", category: "Shared benefits", crop: [0, 1280, 640, 640] },
  { hold: 0.34, title: "Political even-handedness in Claude", pillar: "Pillar 3", category: "Democracy and stability", crop: [640, 640, 640, 640] },
  { hold: 0.36, title: "CAISI and AISI safeguards testing", pillar: "Pillar 2", category: "Safety in law", crop: [1920, 640, 640, 640] },
  { hold: 0.61, title: "Claude’s constitution", pillar: "Pillar 1", category: "Technical safety", crop: [0, 0, 640, 640] },
];

/** Atlas tiles.webp: 3312×2760, células de 276px, 12 colunas, 110 tiles (última linha com 2). */
export const TILE_ATLAS = { cell: 276, cols: 12, count: 110 } as const;

/** Linha do tempo (s) — extraída da configuração pública do bundle. */
export const BEATS = {
  settle: { start: 4, end: 4.5 },
  populate: { start: 4.4, end: 8.8 },
  zoom: { start: 5.5, end: 8.8 },
  subdivide: { start: 7.6, end: 8.9 },
  breatheIn: { start: 9.4, end: 9.9 },
  expand: { start: 9.9, end: 11.6 },
  title: { start: 10.7, end: 11.5 },
  finalHold: { start: 11.6, end: 12.6 },
} as const;

/** Estimativas (não verificadas) — ajustar na comparação visual. */
export const CAMERA = { endScale: 0.45, breathe: 1.04 } as const;
export const FIELD = { tileSize: 138, spacing: 165, spread: 1.75 } as const;
export const FLOAT = { amp: 8, freqMin: 6e-4, freqRange: 7e-4, rampSeconds: 0.33 } as const;
export const COLORS = { ground: "#f5f4ed", card: "#faf9f5", cardBorder: "#dedcd1", ink: "#141413", ink2: "#5e5d59", ink4: "#87867f" } as const;
