import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { Mark } from "../components/Mark";
import { PromptBar } from "../components/PromptBar";
import { FONT, MONO, accent, alpha, ramp, useLayout, easeInOut } from "../theme";
import { cue } from "../timeline";

/**
 * Beat 1+2: words float toward the camera in 3D depth while glowing shapes
 * drift; the prompt bar fades in and types; then everything else blurs away,
 * the brand chip appears and soft rings pulse around the bar.
 */
export const Ask: React.FC<{ brief: Brief }> = ({ brief }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const t = frame / 30;

  const barIn = cue("promptBarIn", "ask");
  const typeA = cue("promptTypeStart", "ask");
  const typeB = cue("promptTypeEnd", "ask");
  const focus = cue("promptFocus", "ask");

  const focusP = ramp(frame, [focus, focus + 18], [0, 1], easeInOut);
  const chars = ramp(frame, [typeA, typeB], [0, brief.prompt.length], (x) => x);
  const barP = ramp(frame, [barIn, barIn + 14], [0, 1]);
  const barW = portrait ? width * 0.86 : Math.min(width * 0.46, 900 * u);

  // camera dolly: everything slowly scales up
  const dolly = 1 + t * 0.035;

  const words = Array.from({ length: 64 }, (_, i) => {
    const w = brief.ambientWords[i % brief.ambientWords.length];
    const x = (random(`x${i}`) - 0.5) * 1.2;
    const y = (random(`y${i}`) - 0.5) * 1.1;
    // depth cycles 0..1 as the camera moves forward
    const d = (random(`z${i}`) + t * 0.12) % 1;
    const scale = 0.45 + d * d * 2.4;
    const blur = Math.max(0, Math.abs(d - 0.5) - 0.15) * 22 * u;
    const op = Math.min(1, d * 3) * Math.min(1, (1 - d) * 4) * (random(`o${i}`) * 0.35 + 0.65);
    return { w, x, y, scale, blur, op, i };
  });

  const shapes = Array.from({ length: 4 }, (_, i) => ({
    x: (random(`sx${i}`) - 0.5) * 0.9,
    y: (random(`sy${i}`) - 0.5) * 0.8,
    s: (60 + random(`ss${i}`) * 90) * u,
    r: t * (20 + i * 9) * (i % 2 ? 1 : -1),
  }));

  return (
    <AbsoluteFill>
      <Backdrop brief={brief} intensity={1 + focusP * 0.3} />
      <AbsoluteFill
        style={{
          transform: `scale(${dolly * (1 + focusP * 0.25)})`,
          filter: `blur(${focusP * 10 * u}px)`,
          opacity: 1 - focusP * 0.85,
        }}
      >
        {words.map(({ w, x, y, scale, blur, op, i }) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: width / 2 + x * width * (0.6 + scale * 0.35),
              top: height / 2 + y * height * (0.6 + scale * 0.3),
              transform: `translate(-50%, -50%) scale(${scale})`,
              fontFamily: brief.result.type === "code" ? MONO : FONT,
              fontSize: 32 * u,
              fontWeight: brief.result.type === "code" ? 700 : 600,
              letterSpacing: brief.result.type === "code" ? 0 : -0.5 * u,
              color: i % 3 === 0 ? accent(brief, i) : alpha(accent(brief, i), 0.75),
              textShadow: `0 0 ${12 * u}px ${alpha(accent(brief, i), 0.7)}`,
              filter: `blur(${blur}px)`,
              opacity: op,
              whiteSpace: "nowrap",
            }}
          >
            {w}
          </div>
        ))}
        {shapes.map((s, i) => (
          <div
            key={`s${i}`}
            style={{
              position: "absolute",
              left: width / 2 + s.x * width,
              top: height / 2 + s.y * height,
              transform: `translate(-50%, -50%) rotate(${s.r}deg) rotateX(${s.r * 0.7}deg)`,
              opacity: 0.85,
            }}
          >
            <Mark brief={brief} size={s.s} glow={0.8} rotate={s.r} builtin />
          </div>
        ))}
      </AbsoluteFill>

      {/* focus rings */}
      {[0, 1, 2].map((k) => {
        const p = ramp(frame, [focus + 6 + k * 5, focus + 30 + k * 5], [0, 1]);
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: barW + (90 + k * 110) * u * p,
              height: 76 * u * (portrait ? 1.25 : 1) + (90 + k * 110) * u * p,
              transform: "translate(-50%, -50%)",
              borderRadius: 999,
              border: `${1.5 * u}px solid ${alpha(accent(brief, k), 0.35 * (1 - k * 0.25))}`,
              opacity: p * (1 - k * 0.2),
              boxShadow: `inset 0 0 ${40 * u}px ${alpha(accent(brief, k), 0.08)}`,
            }}
          />
        );
      })}

      {/* brand chip */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: height / 2 - (portrait ? 100 : 76) * u,
          transform: `translate(-50%, ${(1 - focusP) * 14 * u}px)`,
          opacity: focusP,
          display: "flex",
          alignItems: "center",
          gap: 12 * u,
          fontFamily: FONT,
          fontSize: 22 * u,
          fontWeight: 600,
          letterSpacing: 1.5 * u,
          color: brief.colors.text,
          textTransform: "uppercase",
        }}
      >
        <Mark brief={brief} size={26 * u} mono />
        {brief.brandName}
      </div>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            opacity: barP,
            transform: `translateY(${(1 - barP) * 30 * u}px) scale(${0.96 + barP * 0.04 + focusP * 0.04})`,
          }}
        >
          <PromptBar brief={brief} width={barW} u={u} chars={chars} big={portrait} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
