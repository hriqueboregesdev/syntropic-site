import type { NextConfig } from "next";

/** Site exportado como estático (pasta out/) e publicado no Worker "syntropic-studio" do Cloudflare. */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // sem o selo do Next.js no canto da tela durante o desenvolvimento (pedido do Henrique)
  devIndicators: false,
};

export default nextConfig;
