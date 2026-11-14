import { Composition } from "remotion";
import { DURATION, FPS, HEIGHT, WIDTH } from "./lib/constants";
import { SyntropicFilm } from "./SyntropicFilm";
import { FilmV2 } from "./v2/FilmV2";

export function Root() {
  return (
    <>
      {/* v2: linguagem da referência do fundador (atual) */}
      <Composition id="SyntropicIntelligence" component={FilmV2} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ withAudio: true }} />
      {/* v1: primeira versão, storyboard original */}
      <Composition id="SyntropicIntelligence-v1" component={SyntropicFilm} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ withAudio: true }} />
    </>
  );
}
