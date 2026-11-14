import { AbsoluteFill, Audio, staticFile } from "remotion";
import "../../src/components/intelligence/themes/intelligence.css";
import { loadFonts } from "./lib/fonts";
import { Atmosphere } from "./scenes/Atmosphere";
import { InterfaceScenes } from "./scenes/InterfaceScenes";
import { Scene01Brand } from "./scenes/Scene01Brand";
import { IvoryGround, Scene05Thinking } from "./scenes/Scene05Thinking";
import { Scene06Building } from "./scenes/Scene06Building";
import { Scene07Final } from "./scenes/Scene07Final";

loadFonts();

export type FilmProps = { withAudio: boolean };

/**
 * Syntropic Intelligence · filme institucional, 22 s, 1080×1920, 30 fps.
 * Todas as cenas usam o quadro global do storyboard; as passagens se sobrepõem, sem cortes secos.
 */
export function SyntropicFilm({ withAudio }: FilmProps) {
  return (
    <AbsoluteFill style={{ background: "#141413", fontFamily: "'Syntropic Sans', sans-serif" }}>
      <Atmosphere />
      <Scene01Brand />
      <InterfaceScenes />
      <IvoryGround />
      <Scene05Thinking />
      <Scene06Building />
      <Scene07Final />
      {withAudio ? <Audio src={staticFile("audio/syntropic-intelligence.wav")} /> : null}
    </AbsoluteFill>
  );
}
