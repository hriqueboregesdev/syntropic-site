import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { Selo } from "../../../src/components/intelligence/brand/selo";
import { SIGNATURE } from "../../../src/components/intelligence/content";

/**
 * CENA 01 · Nascimento da marca (quadros 000–089).
 * 000–014 quase preto, luz Clay nas bordas · 015–029 Selo surge · 030–044 definição e aproximação
 * 045–059 SYNTROPIC STUDIO · 060–074 brilho diminui · 075–089 prepara a passagem (sem corte seco).
 */
export function Scene01Brand() {
  const f = useCurrentFrame();
  if (f > 104) return null;

  const seloIn = progress(f, 15, 34, ease.out);
  const seloScale = mix(0.9, 1, progress(f, 15, 44, ease.out));
  const nameIn = progress(f, 45, 59, ease.out);
  const push = mix(1, 1.045, progress(f, 30, 89, ease.camera)); // aproximação quase imperceptível
  const exit = progress(f, 76, 98, ease.inOut);

  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <AbsoluteFill
        style={{
          transform: `scale(${(push * mix(1, 1.06, exit)).toFixed(5)})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Syntropic Sans', sans-serif",
          color: "#FAF9F5",
          paddingBottom: 40,
        }}
      >
        <div style={{ opacity: seloIn, transform: `scale(${seloScale.toFixed(5)})`}}>
          <Selo color="clay" size={232} />
        </div>
        <div
          style={{
            marginTop: 64,
            fontWeight: 700,
            fontSize: 50,
            lineHeight: 1,
            letterSpacing: `${mix(0.42, 0.3, nameIn).toFixed(4)}em`,
            paddingLeft: "0.3em",
            opacity: nameIn,
            transform: `translateY(${((1 - nameIn) * 18).toFixed(2)}px)`,
            whiteSpace: "nowrap",
          }}
        >
          {SIGNATURE.name}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
