import tl from "../timeline.json";

export const FPS = tl.fps;
export const TOTAL_FRAMES = Math.round(tl.total * tl.fps);
export const f = (seconds: number) => Math.round(seconds * FPS);
export type SceneName = keyof typeof tl.scenes;
export type CueName = keyof typeof tl.cues;
export const scene = (name: SceneName) => ({
  from: f(tl.scenes[name].start),
  duration: f(tl.scenes[name].end) - f(tl.scenes[name].start),
});
/** Cue in frames, relative to the start of a scene */
export const cue = (name: CueName, sceneName: SceneName) =>
  f(tl.cues[name]) - f(tl.scenes[sceneName].start);
