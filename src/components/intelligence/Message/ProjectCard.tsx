import { ArrowUpRight, Layers } from "lucide-react";
import { DashboardPreview } from "../Dashboard/DashboardPreview";

/** Cartão do projeto gerado, com miniatura da plataforma. */
export function ProjectCard({ onOpen }: { onOpen?: () => void }) {
  return (
    <div className="si-projectcard">
      <div className="si-projectcard-thumb" aria-hidden>
        <DashboardPreview />
      </div>
      <div className="si-projectcard-body">
        <span className="si-projectcard-title">Prumo · Gestão inteligente de projetos</span>
        <span className="si-projectcard-desc">Painel com indicadores, progresso semanal, carteira de projetos e próximas entregas. Seis módulos, 42 componentes e integrações planejadas.</span>
        <div className="si-projectcard-actions">
          <button type="button" className="si-btn si-btn-primary" onClick={onOpen}><ArrowUpRight size="1.05em" strokeWidth={2.2} />Abrir prévia</button>
          <button type="button" className="si-btn si-btn-ghost"><Layers size="1.05em" strokeWidth={1.9} />Ver arquitetura</button>
        </div>
      </div>
    </div>
  );
}
