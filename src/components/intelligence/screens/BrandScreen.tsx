import type { CSSProperties } from "react";
import { Selo, type SeloColor } from "../brand/selo";
import { SIGNATURE } from "../content";

type BrandScreenProps = {
  tone: "dark" | "light";
  showTagline?: boolean;
  seloSize?: string;
  parts?: { selo?: CSSProperties; name?: CSSProperties; tagline?: CSSProperties };
  style?: CSSProperties;
};

/**
 * Abertura e assinatura: Selo oficial + SYNTROPIC STUDIO (+ frase).
 * O nome é composto em Instrument Sans 700, como composição tipográfica ao lado do símbolo oficial.
 */
export function BrandScreen({ tone, showTagline, seloSize = "6.2em", parts, style }: BrandScreenProps) {
  const seloColor: SeloColor = "clay";
  const ink = tone === "dark" ? "#FAF9F5" : "#141413";
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: ink, ...style }}>
      <div style={parts?.selo}><Selo color={seloColor} size={seloSize} /></div>
      <div style={{ marginTop: "1.35em", fontWeight: 700, fontSize: "1.55em", letterSpacing: "0.32em", paddingLeft: "0.32em", fontStretch: "100%", lineHeight: 1, ...parts?.name }}>
        {SIGNATURE.name}
      </div>
      {showTagline && (
        <p style={{ marginTop: "1.6em", maxWidth: "15em", fontWeight: 500, fontSize: "1.12em", lineHeight: 1.35, color: tone === "dark" ? "#B0AEA5" : "#6E6C66", textWrap: "balance", ...parts?.tagline }}>
          {SIGNATURE.tagline}
        </p>
      )}
    </div>
  );
}
