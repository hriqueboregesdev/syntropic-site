import type { Metadata } from "next";
import { Header } from "@/components/sites/syntropic/header";
import { Footer } from "@/components/sites/syntropic/footer";
import { FormularioBriefing } from "@/components/sites/syntropic/briefing-paginas";

export const metadata: Metadata = { title: "Briefing do seu site · Syntropic Studio", description: "Conte sobre o seu negócio em poucos minutos, pelo celular.", robots: { index: false, follow: false }, alternates: { canonical: "/briefing/preencher" } };

export default function Pagina() {
  return (
    <>
      <div className="b-nao-imprimir"><Header /></div>
      <FormularioBriefing />
      <div className="b-nao-imprimir"><Footer /></div>
    </>
  );
}
