import type { MetadataRoute } from "next";
import { ROTAS_IMPLEMENTADAS } from "@/config/links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(); // data do build publicado
  return ROTAS_IMPLEMENTADAS.map((rota) => ({
    lastModified,
    url: `https://syntropicstudio.com.br${rota === "/" ? "" : rota}`,
    changeFrequency: "monthly",
    priority: rota === "/" ? 1 : 0.7,
  }));
}
