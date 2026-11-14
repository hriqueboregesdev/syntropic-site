import { Composition } from "remotion";
import { DURATION, FPS, HEIGHT, WIDTH } from "./lib/constants";
import { SyntropicFilm } from "./SyntropicFilm";

export function Root() {
  return (
    <Composition
      id="SyntropicIntelligence"
      component={SyntropicFilm}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ withAudio: true }}
    />
  );
}
