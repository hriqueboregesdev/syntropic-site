import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ServicosNitro } from "@/components/sites/syntropic/servicos-nitro";

export const metadata: Metadata = { title: "Serviço · Syntropic Studio", description: "Site, perfil no Google, domínio e publicação para a sua empresa, com assistência mensal opcional." };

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
