import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { Diagnostico } from "@/components/sites/syntropic/diagnostico";
import { diagnostico } from "@/config/paginas";

export const metadata: Metadata = { title: "Diagnóstico · Syntropic Studio", description: diagnostico.apoio };

export default function Pagina() {
  return (
    <>
      <Header />
      <main id="main-content"><Diagnostico /></main>
      <Footer />
    </>
  );
}
