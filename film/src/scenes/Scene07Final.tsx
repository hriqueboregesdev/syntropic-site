import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { BrandScreen } from "../../../src/components/intelligence/screens/BrandScreen";

/**
 * CENA 07 · Assinatura final (570–659), por subtração, sobre Ivory.
 * 585–599 Selo · 600–614 SYNTROPIC STUDIO · 615–629 frase · 630–659 composição parada.
 * Último quadro: identidade centralizada, sem elementos extras.
 */
export function Scene07Final() {
  const f = useCurrentFrame();
  if (f < 582) return null;

  const selo = progress(f, 585, 601, ease.out);
  const seloScale = mix(0.92, 1, progress(f, 585, 625, ease.out));
  const name = progress(f, 600, 614, ease.out);
  const tagline = progress(f, 615, 629, ease.out);

  return (
    <AbsoluteFill style={{ fontFamily: "'Syntropic Sans', sans-serif", fontSize: 36 }}>
      <BrandScreen
        tone="light"
        showTagline
        seloSize="6.4em"
        style={{ paddingBottom: 60 }}
        parts={{
          selo: { opacity: selo, transform: `scale(${seloScale.toFixed(4)})` },
          name: { opacity: name, transform: `translateY(${((1 - name) * 0.5).toFixed(3)}em)` },
          tagline: { opacity: tagline, transform: `translateY(${((1 - tagline) * 0.5).toFixed(3)}em)` },
        }}
      />
    </AbsoluteFill>
  );
}
