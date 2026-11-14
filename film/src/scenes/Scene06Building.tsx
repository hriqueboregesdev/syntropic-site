import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { BuildingScreen } from "../../../src/components/intelligence/screens/BuildingScreen";

/**
 * CENA 06 · Construção do produto (450–569), com a estrutura surgindo desde 432.
 * 450–464 título · 465/480/495 cartões · 510–524 painel · 525–539 detalhes
 * 540–554 painel completo · 555–569 resultado em tela, aproximação discreta.
 */
export function Scene06Building() {
  const f = useCurrentFrame();
  if (f < 430 || f > 588) return null;

  const skeleton = progress(f, 432, 470, ease.out);
  const skeletonOpacity = progress(f, 430, 444, ease.inOut) * (1 - progress(f, 512, 528, ease.inOut));

  const reveal = {
    title: progress(f, 450, 464, ease.out),
    cards: [progress(f, 465, 479, ease.out), progress(f, 480, 494, ease.out), progress(f, 495, 509, ease.out)],
    dashboard: progress(f, 510, 524, ease.out),
  };
  const dashboardReveal = {
    rail: progress(f, 510, 526, ease.out),
    top: progress(f, 514, 528, ease.out),
    kpis: progress(f, 524, 540, ease.linear),
    chart: progress(f, 528, 552, ease.inOut),
    projects: progress(f, 538, 556, ease.inOut),
    tasks: progress(f, 544, 558, ease.linear),
  };

  // aproximação discreta sobre o painel e saída por subtração (570–584)
  const push = mix(1, 1.055, progress(f, 548, 569, ease.camera));
  const out = progress(f, 570, 584, ease.inOut);

  return (
    <AbsoluteFill className="si-film" style={{ opacity: 1 - out }}>
      <div
        className="si-app si-theme-light"
        style={{
          width: "100%",
          height: "100%",
          fontSize: 30,
          background: "transparent",
          transformOrigin: "540px 1260px",
          transform: `scale(${(push * mix(1, 0.97, out)).toFixed(5)})`,
        }}
      >
        <BuildingScreen
          reveal={reveal}
          dashboardReveal={dashboardReveal}
          skeleton={skeleton}
          skeletonOpacity={skeletonOpacity}
          spin={f * 9}
          dashboardStyle={{ fontSize: "0.8em" }}
          style={{ position: "absolute", left: 72, right: 72, top: 214 }}
        />
      </div>
    </AbsoluteFill>
  );
}
