import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { ViaContrato } from "@/components/sites/syntropic/briefing-paginas";

export const metadata: Metadata = { title: "Contrato · Syntropic Studio", description: "Via do contrato da Syntropic Studio.", robots: { index: false, follow: false }, alternates: { canonical: "/briefing/via" } };

export default function Pagina() {
  return (
    <>
      <div className="b-nao-imprimir"><Header /></div>
      <ViaContrato />
      <div className="b-nao-imprimir"><Footer /></div>
    </>
  );
}
