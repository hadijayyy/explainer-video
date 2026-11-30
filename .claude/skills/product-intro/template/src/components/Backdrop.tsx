import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { accent, alpha } from "../theme";

/** Dark background with two slowly drifting brand-colored glows + vignette */
export const Backdrop: React.FC<{ brief: Brief; intensity?: number }> = ({ brief, intensity = 1 }) => {
  const t = useCurrentFrame() / 30;
  const a = accent(brief, 0);
  const b = accent(brief, brief.colors.gradient.length - 1);
  return (
    <AbsoluteFill style={{ background: brief.colors.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 55% at ${30 + 10 * Math.sin(t / 3)}% ${25 + 8 * Math.cos(t / 4)}%, ${alpha(a, 0.28 * intensity)}, transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(55% 50% at ${72 + 8 * Math.cos(t / 3.5)}% ${78 + 6 * Math.sin(t / 5)}%, ${alpha(b, 0.22 * intensity)}, transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.75) 100%)" }}
      />
    </AbsoluteFill>
  );
};
