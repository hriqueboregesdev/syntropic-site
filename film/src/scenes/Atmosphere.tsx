import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, mix, progress } from "../../../src/components/intelligence/animations/motion";

/**
 * Fundo contínuo das cenas 01–04: Dark #141413 com iluminação Clay muito suave nas bordas.
 * A luz nasce (000–044), diminui (060–074), acompanha a interface em nível baixo
 * e se dissipa na passagem para o Ivory (315–329).
 */
export function Atmosphere() {
  const f = useCurrentFrame();
  if (f > 345) return null;

  let glow: number;
  if (f < 15) glow = mix(0, 0.22, progress(f, 0, 14, ease.inOut));
  else if (f < 45) glow = mix(0.22, 0.34, progress(f, 15, 44, ease.inOut));
  else if (f < 60) glow = 0.34;
  else if (f < 90) glow = mix(0.34, 0.14, progress(f, 60, 89, ease.inOut));
  else if (f < 315) glow = 0.14;
  else glow = mix(0.14, 0, progress(f, 315, 329, ease.inOut));

  return (
    <AbsoluteFill style={{ background: "#141413" }}>
      <AbsoluteFill
        style={{
          opacity: glow,
          background:
            "radial-gradient(120% 70% at 50% 50%, rgba(217,119,87,0) 52%, rgba(217,119,87,0.55) 100%), radial-gradient(60% 40% at 50% 104%, rgba(217,119,87,0.6) 0%, rgba(217,119,87,0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
}
