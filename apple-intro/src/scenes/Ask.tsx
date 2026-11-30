import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { WordField } from "../components/WordField";
import { Mark } from "../components/Mark";
import { PromptBar } from "../components/PromptBar";
import { FONT, alpha, ramp, useLayout, easeInOut } from "../theme";
import { cue } from "../timeline";

/**
 * 0-4.3s. Camera flies through a cloud of brand words and glass stars. A dot
 * pops up and stretches into the prompt bar, which types the prompt. Then
 * the world blurs away: brand chip, brand glow and stadium rings frame the bar.
 */
export const Ask: React.FC<{ brief: Brief }> = ({ brief }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { width, height, u, portrait } = useLayout();

  const dot = cue("barDot", "ask");
  const growEnd = cue("barGrowEnd", "ask");
  const typeA = cue("promptTypeStart", "ask");
  const typeB = cue("promptTypeEnd", "ask");
  const focus = cue("promptFocus", "ask");

  const pop = spring({ frame: frame - dot, fps, config: { damping: 12, stiffness: 180 } });
  const grow = ramp(frame, [dot + 4, growEnd], [0, 1], easeInOut);
  const chars = ramp(frame, [typeA, typeB], [0, brief.prompt.length], (x) => x);
  const fp = ramp(frame, [focus, focus + 12], [0, 1], easeInOut);
  const after = Math.max(0, frame - focus) / 30;

  const barH = 104 * u;
  const barW = portrait ? width * 0.88 : width * 0.52;
  // gentle push-in during the focus hold
  const push = 1 + after * 0.025;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Backdrop brief={brief} variant="deep" />
      {/* brand glow + rings appear behind the bar on focus */}
      <AbsoluteFill
        style={{
          opacity: fp,
          background: `radial-gradient(${portrait ? "75% 22%" : "45% 38%"} at 50% 54%, ${alpha(brief.colors.primary, 0.32)}, transparent 70%), radial-gradient(90% 60% at 50% 0%, ${alpha(brief.colors.secondary, 0.25)}, transparent 70%)`,
        }}
      />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {[0, 1, 2, 3].map((k) => {
          const grow2 = ramp(frame, [focus + k * 2, focus + 22 + k * 2], [0.9, 1]);
          const w = barW + (110 + k * 190) * u * (portrait ? 0.45 : 1);
          const h = barH + (110 + k * 170) * u;
          return (
            <div
              key={k}
              style={{
                position: "absolute",
                left: width / 2,
                top: height / 2,
                width: w,
                height: h,
                transform: `translate(-50%, -50%) scale(${grow2})`,
                borderRadius: h / 2,
                border: `${2 * u}px solid ${alpha(brief.colors.primary, 0.26 - k * 0.04)}`,
                boxShadow: `inset 0 0 ${30 * u}px ${alpha(brief.colors.primary, 0.06)}`,
                opacity: fp,
              }}
            />
          );
        })}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          opacity: 1 - fp,
          filter: `blur(${fp * 22 * u}px)`,
          transform: `scale(${1 + fp * 0.15})`,
        }}
      >
        <WordField brief={brief} />
      </AbsoluteFill>

      {/* brand chip */}
      <div
        style={{
          position: "absolute",
          left: width / 2,
          top: height / 2 - barH * 1.05,
          transform: `translate(-50%, -50%) scale(${push}) translateY(${(1 - fp) * 12 * u}px)`,
          opacity: fp,
          display: "flex",
          alignItems: "center",
          gap: 14 * u,
          fontFamily: FONT,
          fontSize: 40 * u,
          fontWeight: 600,
          color: brief.colors.text,
          whiteSpace: "nowrap",
        }}
      >
        <Mark brief={brief} size={46 * u} tone="white" />
        {brief.brandName}
      </div>

      <div
        style={{
          position: "absolute",
          left: width / 2,
          top: height / 2,
          transform: `translate(-50%, -50%) scale(${push * (0.6 + 0.4 * pop)})`,
          opacity: Math.min(1, pop * 1.5),
        }}
      >
        <PromptBar brief={brief} width={barW} height={barH} chars={chars} grow={grow} />
      </div>
    </AbsoluteFill>
  );
};
