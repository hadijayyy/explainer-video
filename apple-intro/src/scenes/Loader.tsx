import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { Mark3D } from "../components/Mark";
import { FONT, alpha, ease, ramp, useLayout } from "../theme";
import { cue } from "../timeline";

/** 6.55-9.0s. Extruded logo spins in 3D and settles, comet-headed progress bar, light comets whip past. */
export const Loader: React.FC<{ brief: Brief; duration: number }> = ({ brief, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const { primary } = brief.colors;
  const spinEnd = cue("loaderSpinEnd", "loader");
  const sp = ramp(frame, [0, spinEnd], [0, 1], ease);
  const rotY = 620 * (1 - sp) + Math.sin(frame / 9) * 6 * sp;
  const p = ramp(frame, [2, duration - 6], [0.4, 0.92], (x) => x);
  const blurIn = ramp(frame, [0, 6], [8, 0]);

  const barW = portrait ? width * 0.78 : width * 0.55;
  const barH = 58 * u;
  const logo = 200 * u;
  const cy = height * (portrait ? 0.45 : 0.42);

  const comets = Array.from({ length: 12 }, (_, i) => {
    const at = (i / 12) * (duration - 16) + random(`ct${i}`) * 6;
    const life = 8;
    const q = (frame - at) / life;
    if (q < 0 || q > 1) return null;
    const x0 = random(`cx${i}`) * width;
    const y0 = random(`cy${i}`) * height;
    const ang = random(`ca${i}`) * Math.PI * 2;
    const len = (260 + random(`cl${i}`) * 300) * u;
    const bend = (random(`cb${i}`) - 0.5) * len;
    const x1 = x0 + Math.cos(ang) * len;
    const y1 = y0 + Math.sin(ang) * len;
    const mx = (x0 + x1) / 2 - Math.sin(ang) * bend;
    const my = (y0 + y1) / 2 + Math.cos(ang) * bend;
    const col = i % 3 === 0 ? "#ffffff" : primary;
    return (
      <path
        key={i}
        d={`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`}
        pathLength={100}
        stroke={col}
        strokeWidth={7 * u}
        strokeLinecap="round"
        fill="none"
        strokeDasharray="28 100"
        strokeDashoffset={100 - q * 122}
        opacity={Math.sin(q * Math.PI)}
        style={{ filter: `drop-shadow(0 0 ${6 * u}px ${col})` }}
      />
    );
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Backdrop brief={brief} variant="sky" drift={2} />
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {comets}
      </svg>
      <div style={{ position: "absolute", left: width / 2 - logo / 2, top: cy - logo, filter: `blur(${blurIn * u}px) drop-shadow(0 0 ${20 * u}px ${alpha(primary, 0.35)})` }}>
        <Mark3D brief={brief} size={logo} rotY={rotY} rotX={6} u={u} />
      </div>
      <div style={{ position: "absolute", left: width / 2 - barW / 2, top: cy + 70 * u, width: barW, fontFamily: FONT }}>
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: barH + 10 * u,
            fontSize: 50 * u,
            fontWeight: 700,
            color: brief.colors.text,
            fontVariantNumeric: "tabular-nums",
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}
        >
          {Math.round(p * 100)}%
        </div>
        <div
          style={{
            height: barH,
            borderRadius: barH * 0.3,
            border: `${2.5 * u}px solid ${alpha(primary, 0.6)}`,
            background: "rgba(0,0,0,0.35)",
            padding: 7 * u,
            boxSizing: "border-box",
            boxShadow: `0 0 ${18 * u}px ${alpha(primary, 0.25)}`,
          }}
        >
          <div
            style={{
              width: `${p * 100}%`,
              height: "100%",
              borderRadius: barH * 0.2,
              background: `linear-gradient(90deg, transparent, ${alpha(primary, 0.5)} 35%, ${primary} 75%, #ffffff 97%)`,
              boxShadow: `${6 * u}px 0 ${26 * u}px ${alpha("#ffffff", 0.6)}, 0 0 ${30 * u}px ${alpha(primary, 0.6)}`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
