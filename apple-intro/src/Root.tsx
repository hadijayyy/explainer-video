import { Composition } from "remotion";
import { Intro } from "./Intro";
import type { Brief } from "./types";
import { FPS, TOTAL_FRAMES } from "./timeline";
import example from "../briefs/example.json";

// Render any brief with: npx remotion render Intro-16x9 out/x.mp4 --props=briefs/<name>.json
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Intro-16x9"
      component={Intro}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={example as Brief}
    />
    <Composition
      id="Intro-9x16"
      component={Intro}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={example as Brief}
    />
  </>
);
