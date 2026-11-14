import type { CSSProperties } from "react";
import { FILM_BUILD_CARDS } from "../content";
import { DashboardPreview, type DashboardReveal } from "../Dashboard/DashboardPreview";
import { DashboardSkeleton } from "../Dashboard/DashboardSkeleton";
import { StepCard } from "../Processing/BuildSteps";
import { rise } from "../animations/motion";

type BuildingScreenProps = {
  /** filme: entrada do título, de cada cartão e do painel */
  reveal?: { title?: number; cards?: (number | undefined)[]; dashboard?: number };
  dashboardReveal?: DashboardReveal;
  /** filme: estrutura do produto (0–1) visível antes do painel */
  skeleton?: number;
  skeletonOpacity?: number;
  spin?: number;
  live?: boolean;
  dashboardStyle?: CSSProperties;
  style?: CSSProperties;
};

/** Construção do produto: título, etapas em cartões e a plataforma tomando forma. */
export function BuildingScreen({ reveal, dashboardReveal, skeleton, skeletonOpacity = 1, spin, live, dashboardStyle, style }: BuildingScreenProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.7em", ...style }}>
      <div style={rise(reveal?.title)}>
        <div className="si-msg-meta" style={{ color: "#A5462B", marginBottom: "0.55em" }}>Syntropic Pro · Em construção</div>
        <h2 className="si-title" style={{ margin: 0, fontSize: "2.05em" }}>Construindo sua plataforma.</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6em", marginTop: "0.9em" }}>
        {FILM_BUILD_CARDS.map((c, i) => (
          <StepCard key={c.title} {...c} spin={spin} live={live} style={rise(reveal?.cards?.[i], 0.8)} />
        ))}
      </div>
      <div style={{ position: "relative", marginTop: "1.2em", ...dashboardStyle }}>
        {skeleton !== undefined && skeletonOpacity > 0 && (
          <DashboardSkeleton p={skeleton} style={{ position: "absolute", inset: 0, opacity: skeletonOpacity }} />
        )}
        <div style={rise(reveal?.dashboard, 1.2, 0.985)}>
          <DashboardPreview reveal={dashboardReveal} />
        </div>
      </div>
    </div>
  );
}
