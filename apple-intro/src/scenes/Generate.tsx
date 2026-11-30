import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { FONT, accent, alpha, ramp, useLayout, easeInOut } from "../theme";
import { cue } from "../timeline";

/** Beat 3: macro close-up of the CTA pill sliding in, pressed, ripple + dot burst */
export const Generate: React.FC<{ brief: Brief }> = ({ brief }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const click = cue("generateClick", "generate");

  const slide = ramp(frame, [0, click], [1, 0], easeInOut);
  const press = frame >= click - 3 && frame < click + 4 ? 0.9 : 1;
  const after = ramp(frame, [click, click + 20], [0, 1]);
  const zoom = 1 + ramp(frame, [click, click + 20], [0, 0.25], easeInOut);

  const s = (portrait ? 1.5 : 1.9) * u;
  const pillH = 130 * s;
  const btn = pillH - 26 * s;

  const dots = Array.from({ length: 90 }, (_, i) => ({
    x: random(`dx${i}`),
    y: random(`dy${i}`),
    d: random(`dd${i}`),
  }));

  return (
    <AbsoluteFill>
      <Backdrop brief={brief} intensity={1.4} />
      {/* dot field revealed after click */}
      {dots.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: width * (0.55 + p.x * 0.45),
            top: height * p.y,
            width: 5 * u,
            height: 5 * u,
            borderRadius: "50%",
            background: accent(brief, i),
            opacity: ramp(frame, [click + p.d * 12, click + 6 + p.d * 12], [0, 0.7]) * (0.4 + 0.6 * p.d),
            boxShadow: `0 0 ${8 * u}px ${accent(brief, i)}`,
          }}
        />
      ))}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${(-0.12 - slide * 0.25) * width}px) scale(${zoom})`,
        }}
      >
        <div
          style={{
            height: pillH,
            borderRadius: pillH / 2,
            display: "flex",
            alignItems: "center",
            gap: 40 * s,
            padding: `0 ${13 * s}px 0 ${50 * s}px`,
            background: "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))",
            border: `${2 * s}px solid rgba(255,255,255,0.14)`,
            boxShadow: `0 0 ${80 * s * (0.4 + after)}px ${alpha(accent(brief), 0.35 + after * 0.3)}`,
            fontFamily: FONT,
            fontSize: 54 * s,
            fontWeight: 400,
            letterSpacing: -s,
            color: alpha(brief.colors.text, 0.85),
            whiteSpace: "nowrap",
          }}
        >
          {brief.buttonLabel}
          <div
            style={{
              width: btn,
              height: btn,
              borderRadius: "50%",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${press})`,
              boxShadow: `0 0 ${30 * s * after}px ${alpha("#ffffff", 0.6)}`,
              position: "relative",
            }}
          >
            <svg width={40 * s} height={40 * s} viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            {/* ripple */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: `${3 * s}px solid ${accent(brief)}`,
                transform: `scale(${1 + after * 1.6})`,
                opacity: (1 - after) * (frame >= click ? 1 : 0),
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
