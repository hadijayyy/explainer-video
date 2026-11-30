import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Mark } from "../components/Mark";
import { FONT, accent, alpha, ramp, useLayout, easeInOut } from "../theme";
import { cue } from "../timeline";

/** Beat 7: light rays sweep in, the mark draws and lands, wordmark + footnote settle */
export const Logo: React.FC<{ brief: Brief }> = ({ brief }) => {
  const frame = useCurrentFrame();
  const { u } = useLayout();
  const hit = cue("logoHit", "logo");
  const rays = ramp(frame, [0, hit], [0, 1]) * (1 - ramp(frame, [hit, hit + 30], [0, 1]));
  const draw = ramp(frame, [4, hit], [0, 1], easeInOut);
  const scale = 1.8 - ramp(frame, [0, hit], [0, 0.8], easeInOut);
  const glow = (1 - ramp(frame, [hit, hit + 24], [0, 1])) * 1.4;
  const word = ramp(frame, [hit + 4, hit + 22], [0, 1]);
  const spin = (1 - draw) * -140;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* rays */}
      <AbsoluteFill
        style={{
          opacity: rays,
          background: `conic-gradient(from ${frame * 2}deg at 50% 45%, ${brief.colors.gradient
            .flatMap((c) => [`transparent`, alpha(c, 0.55), `transparent`])
            .join(", ")}, transparent)`,
          maskImage: "radial-gradient(circle at 50% 45%, black 0%, transparent 60%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 45%, black 0%, transparent 60%)",
          filter: `blur(${6 * u}px)`,
        }}
      />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 34 * u, fontFamily: FONT }}>
        <div style={{ transform: `scale(${scale})` }}>
          <Mark brief={brief} size={170 * u} draw={draw} rotate={spin} glow={glow} mono={brief.mark !== "orb" && frame > hit + 24} />
        </div>
        <div
          style={{
            fontSize: 40 * u,
            fontWeight: 700,
            letterSpacing: (2 + (1 - word) * 14) * u,
            color: brief.colors.text,
            opacity: word,
            textTransform: "uppercase",
          }}
        >
          {brief.brandName}
        </div>
        {brief.footnote && (
          <div style={{ fontSize: 20 * u, color: alpha(brief.colors.text, 0.5), opacity: word, marginTop: -10 * u }}>
            {brief.footnote}
          </div>
        )}
      </AbsoluteFill>
      {/* flash on hit */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, ${alpha(accent(brief), 0.5)}, transparent 50%)`,
          opacity: frame >= hit ? 1 - ramp(frame, [hit, hit + 12], [0, 1]) : 0,
        }}
      />
    </AbsoluteFill>
  );
};
