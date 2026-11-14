import type { CSSProperties, ReactNode } from "react";
import { Selo } from "../brand/selo";
import { PROCESSING } from "../content";

type ProcessingViewProps = {
  title?: string;
  subtitle?: ReactNode;
  /** web: indicador animado por CSS; filme: passe barX (−105 a 300, em %) */
  live?: boolean;
  barX?: number;
  seloSize?: string;
  style?: CSSProperties;
  parts?: { selo?: CSSProperties; title?: CSSProperties; subtitle?: CSSProperties; indicator?: CSSProperties };
};

/** Tela de processamento: Ivory, Selo Clay ao centro, "Pensando…" e indicador discreto. */
export function ProcessingView({ title = PROCESSING.title, subtitle = PROCESSING.subtitle, live, barX, seloSize = "4.6em", style, parts }: ProcessingViewProps) {
  return (
    <div className={`si-processing${live ? " si-proc-live" : ""}`} style={style} role="status" aria-live="polite">
      <div style={parts?.selo}><Selo color="clay" size={seloSize} /></div>
      <div>
        <div className="si-proc-title" style={parts?.title}>{title}</div>
        <div className="si-proc-sub" style={parts?.subtitle}>{subtitle}</div>
      </div>
      <div className="si-proc-track" style={parts?.indicator}>
        <span className="si-proc-bar" style={barX !== undefined ? ({ "--si-proc-x": `${barX}%` } as CSSProperties) : undefined} />
      </div>
    </div>
  );
}
