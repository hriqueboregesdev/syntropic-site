/** Medida de texto com canvas (síncrona e determinística, depois que a fonte carregou). */
let ctx: CanvasRenderingContext2D | null = null;

export function textWidth(text: string, px: number, weight = 700, letterSpacingEm = 0, stretch = "100%") {
  if (typeof document === "undefined") return text.length * px * 0.55;
  if (!ctx) ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return text.length * px * 0.55;
  ctx.font = `${weight} ${px}px 'Syntropic Sans'`;
  try {
    (ctx as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch = stretch === "100%" ? "normal" : "semi-condensed";
  } catch {
    /* navegador sem suporte */
  }
  return ctx.measureText(text).width + Math.max(0, Array.from(text).length - 1) * letterSpacingEm * px;
}
