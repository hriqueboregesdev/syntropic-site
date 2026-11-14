import { AbsoluteFill, Audio, staticFile } from "remotion";
import "../../../src/components/intelligence/themes/intelligence.css";
import { loadFonts } from "../lib/fonts";
import { DarkBackground } from "./Background";
import { InterfaceV2 } from "./InterfaceV2";
import { BuildPreview, CodeStream, Kinetic, LightWipe, SignatureV2, ThinkingV2 } from "./LightScenes";
import { LogoIntro } from "./LogoIntro";

loadFonts();

/**
 * Syntropic Intelligence · v2, na linguagem da referência do fundador:
 * entradas pelo foco, câmera viva com desfoque de movimento, luzes em deriva,
 * cortina clara, código em fluxo, tipografia cinética e assinatura animada.
 *
 * 000–096 abertura do Selo · 088–322 interface · 290–322 cortina clara · 316–392 Pensando
 * 364–456 código · 444–492 plataforma · 480–574 tipografia cinética · 564–660 assinatura
 */
export function FilmV2({ withAudio }: { withAudio: boolean }) {
  return (
    <AbsoluteFill style={{ background: "#141413", fontFamily: "'Syntropic Sans', sans-serif" }}>
      <DarkBackground />
      <LogoIntro />
      <InterfaceV2 />
      <LightWipe />
      <ThinkingV2 />
      <CodeStream />
      <BuildPreview />
      <Kinetic />
      <SignatureV2 />
      {withAudio ? <Audio src={staticFile("audio/syntropic-intelligence-v2.wav")} /> : null}
    </AbsoluteFill>
  );
}
