import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

/** Short cross-fade at both ends of a scene so hard cuts never flash */
export const SceneFrame: React.FC<{ duration: number; fadeIn?: number; fadeOut?: number; children: React.ReactNode }> = ({
  duration,
  fadeIn = 4,
  fadeOut = 4,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, Math.max(1, fadeIn), duration - Math.max(1, fadeOut), duration],
    [fadeIn ? 0 : 1, 1, 1, fadeOut ? 0 : 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};
