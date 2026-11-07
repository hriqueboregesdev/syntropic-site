#!/usr/bin/env node
/** Baixa as miniaturas dos nós dos popovers "Related articles" para public/sites/anthropic-com/images/related/ (fora do Git). */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const data = JSON.parse(readFileSync("docs/research/anthropic-com/related-articles.json", "utf8"));
const dir = "public/sites/anthropic-com/images/related";
mkdirSync(dir, { recursive: true });
// grava o caminho local no JSON de referência (usado por src/config/related.ts)
for (const p of data.popovers) for (const n of p.nodes) if (n.image) n.local = `/sites/anthropic-com/images/related/${relatedImageName(n.image)}`;
writeFileSync("docs/research/anthropic-com/related-articles.json", JSON.stringify(data, null, 1));
const urls = [...new Set(data.popovers.flatMap((p) => p.nodes.map((n) => n.image)).filter(Boolean))];
for (const u of urls) {
  const file = `${dir}/${relatedImageName(u)}`;
  if (existsSync(file)) continue;
  const r = await fetch(u, { headers: { accept: "image/webp,image/png" } });
  if (!r.ok) { console.error("falhou", r.status, u); continue; }
  writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  console.log("ok", file);
}
/** nome local estável: hash da URL + extensão do formato servido (o otimizador do site original entrega WebP) */
export function relatedImageName(u) { return createHash("sha1").update(u).digest("hex").slice(0, 12) + (u.includes("/_next/image") ? ".webp" : ".png"); }
