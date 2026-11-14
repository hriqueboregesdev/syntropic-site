import { AbsoluteFill, Audio, staticFile } from "remotion";
import "../../../src/components/intelligence/themes/intelligence.css";
import { loadFonts } from "../lib/fonts";
import { DarkBackground } from "./Background";
import { InterfaceV2 } from "./InterfaceV2";
import { CodeStream, Kinetic, LightWipe, SignatureV2, ThinkingV2 } from "./LightScenes";
import { SiteFull } from "./SiteFull";
import { LogoIntro } from "./LogoIntro";

loadFonts();

/**
 * Syntropic Intelligence · v2, na linguagem da referência do fundador:
 * entradas pelo foco, câmera viva com desfoque de movimento, luzes em deriva,
 * cortina clara, código em fluxo, tipografia cinética e assinatura animada.
 *
 * 000–096 abertura do Selo · 088–322 interface · 290–322 cortina clara · 316–392 Pensando
 * 364–436 código do site · 424–528 site em tela cheia · 516–590 tipografia cinética · 578–660 assinatura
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
      <SiteFull />
      <Kinetic />
      <SignatureV2 />
      {withAudio ? <Audio src={staticFile("audio/syntropic-intelligence-v2.wav")} /> : null}
    </AbsoluteFill>
  );
}
