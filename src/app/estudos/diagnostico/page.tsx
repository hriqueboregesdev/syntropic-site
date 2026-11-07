import type { Metadata } from "next";
import { Header } from "@/components/sites/anthropic-com/header";
import { Footer } from "@/components/sites/anthropic-com/footer";
import { DiagnosticoDemo } from "@/components/sites/syntropic/diagnostico-demo";

/** Rota de estudo (não é página do site): demonstração de integração pedida na passagem da issue #59. Fora da home. */
export const metadata: Metadata = { title: "Estudo · Diagnóstico · Syntropic Studio", robots: { index: false, follow: false } };

export default function EstudoDiagnostico() {
  return (
    <>
      <Header />
      <main id="main-content"><DiagnosticoDemo /></main>
      <Footer />
    </>
  );
}
