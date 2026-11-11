import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { VerificarContrato } from "@/components/sites/syntropic/briefing-paginas";

export const metadata: Metadata = { title: "Verificar contrato · Syntropic Studio", description: "Confira a autenticidade de um contrato da Syntropic Studio.", robots: { index: false, follow: false }, alternates: { canonical: "/briefing/verificar" } };

export default function Pagina() {
  return (
    <>
      <div className="b-nao-imprimir"><Header /></div>
      <VerificarContrato />
      <div className="b-nao-imprimir"><Footer /></div>
    </>
  );
}
