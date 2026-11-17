import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ServicosV6 } from "@/components/sites/syntropic/servicos-v6";

export const metadata: Metadata = { title: "Serviço · Syntropic Studio", description: "Site completo e Perfil da Empresa no Google para a sua empresa, com domínio, publicação e revisão incluídos." };

/** Serviço único (v6, 17/11/2026): site completo + Google, com assistência mensal opcional. Rascunho a aprovar. */
export default function Servicos() {
  return (
    <>
      <Header />
      <main id="main-content"><ServicosV6 /></main>
      <Footer />
    </>
  );
}
