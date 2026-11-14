import type { Metadata } from "next";
import { IntelligenceApp } from "@/components/intelligence/screens/IntelligenceApp";

export const metadata: Metadata = {
  title: "Syntropic Intelligence · Syntropic Studio",
  description: "Interface conceitual de inteligência artificial criada pela Syntropic Studio para demonstração.",
  // Peça de demonstração: fora dos buscadores até aprovação do fundador.
  robots: { index: false, follow: false },
};

export default function IntelligencePage() {
  return <IntelligenceApp />;
}
