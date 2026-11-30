import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import type { Brief } from "./types";
import { scene, type SceneName } from "./timeline";
import { Ask } from "./scenes/Ask";
import { Generate } from "./scenes/Generate";
import { Loader } from "./scenes/Loader";
import { Result } from "./scenes/Result";
import { Tagline } from "./scenes/Tagline";
import { Logo } from "./scenes/Logo";

// Scenes cut hard like the reference; overlaps (loader/result, tagline/logo) are in timeline.json.
const S: React.FC<{ name: SceneName; children: (duration: number) => React.ReactNode }> = ({ name, children }) => {
  const { from, duration } = scene(name);
  return (
    <Sequence from={from} durationInFrames={duration} name={name}>
      {children(duration)}
    </Sequence>
  );
};

export const Intro: React.FC<Brief> = (brief) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <S name="ask">{() => <Ask brief={brief} />}</S>
    <S name="generate">{(d) => <Generate brief={brief} duration={d} />}</S>
    <S name="loader">{(d) => <Loader brief={brief} duration={d} />}</S>
    <S name="result">{(d) => <Result brief={brief} duration={d} />}</S>
    <S name="tagline">{() => <Tagline brief={brief} />}</S>
    <S name="logo">{() => <Logo brief={brief} />}</S>
    {brief.audio ? <Audio src={staticFile(brief.audio)} /> : null}
  </AbsoluteFill>
);
