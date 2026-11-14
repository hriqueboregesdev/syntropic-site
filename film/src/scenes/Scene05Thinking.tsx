import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { PROCESSING } from "../../../src/components/intelligence/content";
import { ProcessingView } from "../../../src/components/intelligence/Processing/ProcessingView";

/**
 * Passagem para o Ivory (fim da CENA 04, 315–359) e CENA 05 · a inteligência trabalhando (360–449).
 * 315–329 o escuro se desfaz · 330–344 Selo Clay ao centro · 345–359 tela inteira Ivory
 * 360–374 "Pensando…" · 375–389 primeira linha · 390–404 indicador · 405–419 nova linha
 * 420–449 a composição sobe e abre espaço para a estrutura do produto.
 */
export function IvoryGround() {
  const f = useCurrentFrame();
  if (f < 312) return null;
  return <AbsoluteFill style={{ background: "#FAF9F5", opacity: progress(f, 318, 340, ease.inOut) }} />;
}

export function Scene05Thinking() {
  const f = useCurrentFrame();
  if (f < 328 || f > 458) return null;

  const seloIn = progress(f, 330, 346, ease.out);
  const seloScale = mix(0.92, 1, progress(f, 330, 360, ease.out));
  const titleIn = progress(f, 360, 374, ease.out);
  const line1In = progress(f, 375, 389, ease.out);
  const line1Out = progress(f, 405, 412, ease.inOut);
  const line2In = progress(f, 410, 422, ease.out);
  const indicatorIn = progress(f, 390, 404, ease.out);

  // indicador discreto: um segmento Clay percorre o trilho em ciclos de 30 quadros
  const cycle = Math.max(0, f - 392) / 30;
  const barX = mix(-105, 300, ease.inOut(cycle - Math.floor(cycle)));

  // abertura para a construção
  const lift = progress(f, 420, 449, ease.inOut);
  const out = progress(f, 440, 456, ease.inOut);

  const subtitle = (
    <span style={{ position: "relative", display: "block", height: "1.5em", width: "22em" }}>
      <span style={{ position: "absolute", inset: 0, opacity: line1In * (1 - line1Out), transform: `translateY(${((1 - line1In) * 0.5 - line1Out * 0.4).toFixed(3)}em)` }}>{PROCESSING.phases[0]}</span>
      <span style={{ position: "absolute", inset: 0, opacity: line2In, transform: `translateY(${((1 - line2In) * 0.5).toFixed(3)}em)` }}>{PROCESSING.phases[1]}</span>
    </span>
  );

  return (
    <AbsoluteFill className="si-film" style={{ opacity: 1 - out }}>
      <div className="si-app si-theme-light" style={{ width: "100%", height: "100%", fontSize: 40, background: "transparent" }}>
        <ProcessingView
          title="Pensando…"
          subtitle={subtitle}
          barX={barX}
          seloSize="5.4em"
          style={{
            background: "transparent",
            transform: `translateY(${mix(-40, -470, lift).toFixed(2)}px) scale(${mix(1, 0.74, lift).toFixed(4)})`,
          }}
          parts={{
            selo: { opacity: seloIn, transform: `scale(${seloScale.toFixed(4)})` },
            title: { opacity: titleIn, transform: `translateY(${((1 - titleIn) * 0.4).toFixed(3)}em)` },
            subtitle: { opacity: 1, fontSize: "0.85em" },
            indicator: { opacity: indicatorIn, transform: `scaleX(${mix(0.6, 1, indicatorIn).toFixed(4)})` },
          }}
        />
      </div>
    </AbsoluteFill>
  );
}
