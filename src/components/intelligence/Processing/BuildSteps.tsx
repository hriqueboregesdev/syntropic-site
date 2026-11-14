import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { STATE_LABEL, type StepState } from "../content";

/** Indicador de estado: concluído (Olive), em andamento (anel Clay), na fila. */
export function StateIndicator({ state, spin }: { state: StepState; spin?: number }) {
  if (state === "done") {
    return <span className="si-ind si-ind-done"><Check size="62%" strokeWidth={3} /></span>;
  }
  if (state === "active") {
    return <span className="si-ind si-ind-active" style={spin !== undefined ? ({ "--si-spin": `${spin}deg` } as CSSProperties) : undefined} />;
  }
  return <span className="si-ind si-ind-pending" />;
}

type BuildStepsProps = {
  steps: { label: string; state: StepState }[];
  /** web: anima o anel com CSS; filme: passe spin (graus) */
  live?: boolean;
  spin?: number;
};

/** Lista compacta das etapas de construção (usada na conversa). */
export function BuildSteps({ steps, live, spin }: BuildStepsProps) {
  return (
    <div className={`si-steps${live ? " si-spin" : ""}`} role="list" aria-label="Etapas do projeto">
      {steps.map((s) => (
        <div key={s.label} className={`si-step is-${s.state}`} role="listitem">
          <StateIndicator state={s.state} spin={spin} />
          <span className="si-step-label">{s.label}</span>
          <span className="si-step-state">{STATE_LABEL[s.state]}</span>
        </div>
      ))}
    </div>
  );
}

type StepCardProps = { title: string; sub?: string; state: StepState; spin?: number; live?: boolean; style?: CSSProperties };

/** Cartão de etapa em destaque (cena de construção). */
export function StepCard({ title, sub, state, spin, live, style }: StepCardProps) {
  return (
    <div className={`si-stepcard${live ? " si-spin" : ""}`} style={style}>
      <StateIndicator state={state} spin={spin} />
      <span>
        <span className="si-stepcard-title">{title}</span>
        {sub ? <span className="si-stepcard-sub">{sub}</span> : null}
      </span>
      <span className={`si-chip si-chip-${state}`}>{STATE_LABEL[state]}</span>
    </div>
  );
}
