import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { Mark } from "../components/Mark";
import { FONT, alpha, mix, ramp, useLayout, easeIn } from "../theme";
import { cue } from "../timeline";

/**
 * 11.45-14.75s. The logo tile appears alone, then the tagline is revealed word
 * by word (blur-in) with the tile riding along as the cursor. The tile leaves,
 * the line holds, then smears out.
 */
export const Tagline: React.FC<{ brief: Brief }> = ({ brief }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { u, portrait, width } = useLayout();
  const cIn = cue("cursorIn", "tagline");
  const a = cue("taglineTypeStart", "tagline");
  const b = cue("taglineTypeEnd", "tagline");
  const cOut = cue("cursorOut", "tagline");
  const ex = cue("taglineExit", "tagline");

  const words = brief.tagline.split(" ");
  const weights = words.map((w) => 2 + w.length);
  const total = weights.reduce((s, x) => s + x, 0);
  let acc = 0;
  const starts = weights.map((w) => {
    const s = a + ((b - a) * acc) / total;
    acc += w;
    return s;
  });

  const tileIn = spring({ frame: frame - cIn, fps, config: { damping: 13, stiffness: 160 } });
  const tileOut = ramp(frame, [cOut, cOut + 6], [1, 0], easeIn);
  const tile = tileIn * tileOut;
  const exitP = ramp(frame, [ex, ex + 9], [0, 1], easeIn);
  const maxW = portrait ? width * 0.86 : width * 0.9;
  // one line like the reference whenever it fits at a readable size
  const fit = (maxW * 0.92) / (brief.tagline.length * 0.5 + 2.2);
  const oneLine = !portrait || fit >= 50 * u;
  const fontSize = oneLine ? Math.min((portrait ? 76 : 84) * u, fit) : 72 * u;
  const tileSize = fontSize * 1.55;

  return (
    <AbsoluteFill>
      <Backdrop brief={brief} variant="split" />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          padding: `0 ${70 * u}px`,
          filter: `blur(${exitP * 18 * u}px)`,
          opacity: 1 - exitP * 0.75,
          transform: `scaleX(${1 + exitP * 0.12})`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            columnGap: fontSize * 0.26,
            rowGap: fontSize * 0.2,
            maxWidth: maxW,
            flexWrap: oneLine ? "nowrap" : "wrap",
            fontFamily: FONT,
            fontSize,
            fontWeight: 600,
            letterSpacing: -0.015 * fontSize,
            color: brief.colors.text,
          }}
        >
          {words.map((w, i) => {
            if (frame < starts[i]) return null;
            const p = ramp(frame, [starts[i], starts[i] + 5], [0, 1]);
            return (
              <span key={i} style={{ opacity: p, filter: `blur(${(1 - p) * 10 * u}px)`, transform: `translateX(${(1 - p) * -14 * u}px)`, display: "inline-block" }}>
                {w}
              </span>
            );
          })}
          {tile > 0.01 && (
            <div style={{ width: tileSize * tile, height: tileSize, perspective: 500 * u, marginLeft: -fontSize * 0.06 }}>
              <div
                style={{
                  width: tileSize,
                  height: tileSize,
                  transform: `scale(${tile}) rotateY(${18 + Math.sin(frame / 7) * 8}deg) rotateX(${10 + Math.cos(frame / 9) * 6}deg)`,
                  transformOrigin: "left center",
                  borderRadius: tileSize * 0.24,
                  background: `linear-gradient(145deg, ${mix(brief.colors.bg, "#ffffff", 0.14)}, ${mix(brief.colors.bg, "#000000", 0.3)})`,
                  border: `${1.5 * u}px solid rgba(255,255,255,0.14)`,
                  boxShadow: `0 ${10 * u}px ${30 * u}px rgba(0,0,0,0.55), 0 0 ${24 * u}px ${alpha(brief.colors.primary, 0.2)}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Mark brief={brief} size={tileSize * 0.55} tone="white" />
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
