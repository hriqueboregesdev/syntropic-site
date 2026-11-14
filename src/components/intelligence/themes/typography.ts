/**
 * Tipografia da Syntropic Intelligence.
 *
 * Instrument Sans (OFL), a sem serifa oficial do padrão v5 da marca: grotesca
 * contemporânea, eixo de largura e peso variáveis, suporte completo ao português.
 * Pesos usados: 500 (Medium), 600 (Semibold), 700 (Bold). Nunca itálico.
 */
export const FONT_FAMILY = "'Syntropic Sans', 'Instrument Sans', system-ui, sans-serif";

export const FONT_FILES = {
  latin: "fonts/syntropic/v5-editorial/instrument-sans-latin-wdth-normal.woff2",
  latinExt: "fonts/syntropic/v5-editorial/instrument-sans-latin-ext-wdth-normal.woff2",
} as const;

export const weight = { medium: 500, semibold: 600, bold: 700 } as const;
