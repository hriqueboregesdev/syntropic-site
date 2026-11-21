import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ConteudoNitro } from "@/components/sites/syntropic/conteudo-nitro";
import { paginaQuantoCusta as pagina } from "@/config/conteudo";

export const metadata: Metadata = {
  title: pagina.tituloAba,
  description: pagina.descricao,
  alternates: { canonical: pagina.caminho },
  openGraph: { type: "website", locale: "pt_BR", siteName: "Syntropic Studio", title: pagina.tituloAba, description: pagina.descricao, url: pagina.caminho, images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }] },
};

/** Página de conteúdo para a busca (21/11/2026). Texto em src/config/conteudo.ts. */
export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content"><ConteudoNitro pagina={pagina} /></main>
      <Footer />
    </>
  );
}
