import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { alpha } from "../theme";

/**
 * deep:    opening world, near-black with a faint brand haze
 * sky:     generate / loader / result. Secondary-colored sky on top, brand glow bottom-left
 * split:   tagline. Brand glow top-left, secondary bottom-right, black middle
 */
export const Backdrop: React.FC<{ brief: Brief; variant: "deep" | "sky" | "split"; drift?: number }> = ({
  brief,
  variant,
  drift = 0,
}) => {
  const t = useCurrentFrame() / 30 + drift;
  const { bg, primary, secondary } = brief.colors;
  let layers: string[];
  if (variant === "deep") {
    layers = [
      `radial-gradient(70% 60% at ${40 + 6 * Math.sin(t / 2)}% 60%, ${alpha(primary, 0.13)}, transparent 70%)`,
      `radial-gradient(60% 50% at 80% 10%, ${alpha(secondary, 0.1)}, transparent 70%)`,
    ];
  } else if (variant === "sky") {
    layers = [
      `radial-gradient(130% 75% at ${55 + 5 * Math.sin(t / 3)}% -5%, ${alpha(secondary, 0.62)}, transparent 62%)`,
      `radial-gradient(85% 70% at ${8 + 4 * Math.cos(t / 3)}% 105%, ${alpha(primary, 0.42)}, transparent 65%)`,
      `linear-gradient(180deg, ${alpha(secondary, 0.18)}, transparent 70%)`,
    ];
  } else {
    layers = [
      `radial-gradient(70% 80% at ${8 + 4 * Math.sin(t / 3)}% 10%, ${alpha(primary, 0.42)}, transparent 62%)`,
      `radial-gradient(60% 70% at ${95 - 4 * Math.cos(t / 3)}% 100%, ${alpha(secondary, 0.45)}, transparent 62%)`,
    ];
  }
  return (
    <AbsoluteFill style={{ background: bg }}>
      {layers.map((l, i) => (
        <AbsoluteFill key={i} style={{ background: l }} />
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(130% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};
