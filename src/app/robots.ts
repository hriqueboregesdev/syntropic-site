import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/destino-pendente"] },
    sitemap: "https://syntropicstudio.com.br/sitemap.xml",
  };
}
