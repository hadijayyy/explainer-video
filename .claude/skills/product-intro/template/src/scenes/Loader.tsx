import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { Mark } from "../components/Mark";
import { FONT, accent, grad, ramp, useLayout, easeInOut } from "../theme";

/** Beat 4: spinning mark + glowing progress bar counting up, light streaks orbit */
export const Loader: React.FC<{ brief: Brief; duration: number }> = ({ brief, duration }) => {
  const frame = useCurrentFrame();
  const { u, portrait, width } = useLayout();
  const p = ramp(frame, [2, duration - 4], [0, 1], easeInOut);
  const barW = portrait ? width * 0.7 : 560 * u;
  return (
    <AbsoluteFill>
      <Backdrop brief={brief} intensity={1.2} />
      {/* orbiting streaks */}
      {[0, 1, 2].map((k) => (
        <div
          key={k}
          style={{
            position: "absolute",
            left: "50%",
            top: "46%",
            width: (380 + k * 160) * u,
            height: (380 + k * 160) * u,
            transform: `translate(-50%, -50%) rotate(${frame * (6 - k * 1.5) + k * 120}deg)`,
            borderRadius: "50%",
            borderTop: `${3 * u}px solid ${accent(brief, k)}`,
            opacity: 0.55 - k * 0.12,
            filter: `blur(${1 + k}px)`,
          }}
        />
      ))}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 50 * u, fontFamily: FONT }}>
        <Mark brief={brief} size={110 * u} rotate={frame * 4} glow={0.6} />
        <div style={{ position: "relative", width: barW }}>
          <div
            style={{
              height: 16 * u,
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
              border: `${1.5 * u}px solid rgba(255,255,255,0.14)`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${p * 100}%`,
                height: "100%",
                borderRadius: 999,
                background: grad(brief),
                boxShadow: `0 0 ${24 * u}px ${accent(brief)}`,
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              right: 0,
              top: -44 * u,
              fontSize: 26 * u,
              fontWeight: 700,
              color: brief.colors.text,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {Math.round(p * 100)}%
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
