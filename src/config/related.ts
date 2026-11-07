/**
 * Popovers "Related articles" (chip "···" dos cards). Dados capturados do original por
 * scripts/capture-related.mjs → docs/research/anthropic-com/related-articles.json.
 * Miniaturas: scripts/fetch-related-images.mjs (fora do Git). Links passam por links.ts (destino pendente).
 */
import raw from "../../docs/research/anthropic-com/related-articles.json";
import { resolveHref, type SiteLinkDef } from "./links";

export interface RelatedNode { x: number; y: number; r: number; image?: string; current: boolean; link: SiteLinkDef }
export interface RelatedCard { eyebrows: string[]; lines: number; link: SiteLinkDef }
export interface Related { label: string; summary: string; nodes: RelatedNode[]; edges: number[][]; cards: RelatedCard[]; viewMore: SiteLinkDef }

const def = (id: string, label: string, original: string): SiteLinkDef => ({
  id, label, original, kind: /^(https?:|mailto:)/.test(original) ? "externo" : "interno", status: "pendente",
});

export const related: Related[] = raw.popovers.map((p, i) => ({
  label: p.label,
  summary: p.summary,
  edges: p.edges,
  nodes: p.nodes.map((n, j) => ({ x: n.x, y: n.y, r: p.r, current: n.current, image: (n as { local?: string }).local, link: def(`rel-${i}-${j}`, n.label ?? "", n.href ?? "/") })),
  cards: p.cards.map((c, j) => ({ eyebrows: c.eyebrows, lines: c.lines, link: def(`rel-${i}-card-${j}`, c.title, c.href) })),
  viewMore: def(`rel-${i}-more`, "View more", p.viewMore ?? "/search"),
}));

/** Índices na ordem da página: 0–2 anúncios, 3–6 Learn more. */
export const relatedFor = (index: number) => related[index];
export { resolveHref };
