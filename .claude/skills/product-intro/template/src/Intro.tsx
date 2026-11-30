import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import type { Brief } from "./types";
import { SceneFrame } from "./components/SceneFrame";
import { scene } from "./timeline";
import { Ask } from "./scenes/Ask";
import { Generate } from "./scenes/Generate";
import { Loader } from "./scenes/Loader";
import { Result } from "./scenes/Result";
import { Tagline } from "./scenes/Tagline";
import { Logo } from "./scenes/Logo";

const S: React.FC<{ name: Parameters<typeof scene>[0]; fadeIn?: number; fadeOut?: number; children: (d: number) => React.ReactNode }> = ({
  name,
  fadeIn,
  fadeOut,
  children,
}) => {
  const { from, duration } = scene(name);
  return (
    <Sequence from={from} durationInFrames={duration} name={name}>
      <SceneFrame duration={duration} fadeIn={fadeIn} fadeOut={fadeOut}>
        {children(duration)}
      </SceneFrame>
    </Sequence>
  );
};

export const Intro: React.FC<Brief> = (brief) => (
  <AbsoluteFill style={{ background: brief.colors.bg }}>
    <S name="ask" fadeIn={8}>{() => <Ask brief={brief} />}</S>
    <S name="generate">{() => <Generate brief={brief} />}</S>
    <S name="loader">{(d) => <Loader brief={brief} duration={d} />}</S>
    <S name="result">{(d) => <Result brief={brief} duration={d} />}</S>
    <S name="tagline">{() => <Tagline brief={brief} />}</S>
    <S name="logo" fadeOut={0}>{() => <Logo brief={brief} />}</S>
    {brief.audio && <Audio src={staticFile(brief.audio)} />}
  </AbsoluteFill>
);
