import type { Metadata, Viewport } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ServicosNitro } from "@/components/sites/syntropic/servicos-nitro";

export const metadata: Metadata = { title: "Serviço e preços · Syntropic Studio", description: "Site, Perfil no Google e WhatsApp Business para a sua empresa, com preços abertos: monte o seu plano e veja o total na hora." };

/** Serviço único: página refeita do zero no teste de 18/11/2026 (referência: página Nitro da Discord). Rascunho a aprovar. */
export default function Servicos() {
  return (
    <>
      <Header />
      <main id="main-content"><ServicosNitro /></main>
      <Footer />
    </>
  );
}

// cor da barra do navegador no celular (Android): a mesma do topo da página
export const viewport: Viewport = { themeColor: "#4752C4" };
