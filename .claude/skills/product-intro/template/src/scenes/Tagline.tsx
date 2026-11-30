import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { Mark } from "../components/Mark";
import { FONT, accent, alpha, ramp, useLayout } from "../theme";
import { cue } from "../timeline";

/** Beat 6: tagline types out with the brand mark as the cursor, then streaks away */
export const Tagline: React.FC<{ brief: Brief }> = ({ brief }) => {
  const frame = useCurrentFrame();
  const { u, portrait, width } = useLayout();
  const a = cue("taglineTypeStart", "tagline");
  const b = cue("taglineTypeEnd", "tagline");
  const exit = cue("taglineExit", "tagline");
  const n = Math.floor(ramp(frame, [a, b], [0, brief.tagline.length], (x) => x));
  const done = n >= brief.tagline.length;
  const ex = ramp(frame, [exit, exit + 10], [0, 1], (x) => x * x);
  const cursorOn = !done || frame < b + 10;
  const size = (portrait ? 76 : 66) * u;

  return (
    <AbsoluteFill>
      <Backdrop brief={brief} intensity={0.9} />
      {/* exit streaks */}
      {Array.from({ length: 7 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${10 + i * 12}%`,
            top: `${42 + ((i * 37) % 16)}%`,
            width: width * 0.25,
            height: 3 * u,
            background: `linear-gradient(90deg, transparent, ${accent(brief, i)}, transparent)`,
            transform: `translateX(${(ex - 0.5) * width * 0.8}px) rotate(-8deg)`,
            opacity: ex * (1 - ex) * 3,
            filter: `blur(${u}px)`,
          }}
        />
      ))}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: `0 ${80 * u}px`,
          transform: `translateX(${ex * width * 0.15}px) scaleX(${1 + ex * 0.6})`,
          filter: `blur(${ex * 14 * u}px)`,
          opacity: 1 - ex,
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: size,
            fontWeight: 700,
            letterSpacing: -1.5 * u,
            lineHeight: 1.25,
            color: brief.colors.text,
            textAlign: "center",
            maxWidth: portrait ? width * 0.86 : width * 0.7,
            textShadow: `0 0 ${30 * u}px ${alpha(accent(brief), 0.35)}`,
          }}
        >
          {brief.tagline.slice(0, n)}
          {cursorOn && (
            <span style={{ display: "inline-block", verticalAlign: "middle", marginLeft: 10 * u, transform: `translateY(${-4 * u}px)` }}>
              <Mark brief={brief} size={size * 0.85} rotate={frame * 3} glow={0.4} mono={brief.mark !== "orb"} />
            </span>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
