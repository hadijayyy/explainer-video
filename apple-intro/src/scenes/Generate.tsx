import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Backdrop } from "../components/Backdrop";
import { SendButton } from "../components/PromptBar";
import { FONT, alpha, keys, mix, ramp, useLayout } from "../theme";
import { cue } from "../timeline";

/**
 * 4.3-6.55s. Macro shot: the camera glides along a huge pill that runs off the
 * left edge, its label reveals letter by letter, rim light blue on top and
 * brand-colored underneath, a dot grid sparkles in, the button is pressed.
 */
export const Generate: React.FC<{ brief: Brief; duration: number }> = ({ brief, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const { primary, secondary, bg, text } = brief.colors;
  const la = cue("labelRevealStart", "generate");
  const lb = cue("labelRevealEnd", "generate");
  const dotsIn = cue("dotsIn", "generate");
  const click = cue("generateClick", "generate");

  const H = (portrait ? 300 : 345) * u;
  const btn = H * 0.68;
  const fontSize = H * 0.4;
  // camera move: button glides from right to just left of center, slight rise and push-in
  const bx = keys(frame, [0, 8, 22, duration], [0.74, 0.56, 0.5, 0.44].map((v) => v * width));
  const by = keys(frame, [0, duration], [0.5, 0.45].map((v) => v * height));
  const zoom = keys(frame, [0, duration], [1.0, 1.07]);
  const press = frame >= click && frame < click + 5 ? 0.92 : 1;
  const flash = ramp(frame, [click, click + 14], [1, 0]) * (frame >= click ? 1 : 0);

  const letters = brief.buttonLabel.split("");
  const spacing = 34 * u;
  const cols = Math.ceil(width / spacing);
  const rows = Math.ceil(height / spacing);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Backdrop brief={brief} variant="sky" />
      {/* dot grid, right side + bottom, flickers in */}
      {Array.from({ length: cols * rows }, (_, i) => {
        const cx = i % cols;
        const cy = Math.floor(i / cols);
        const x = cx * spacing + spacing / 2;
        const y = cy * spacing + spacing / 2;
        const zone = Math.max((x / width - 0.6) * 2.6, (y / height - 0.7) * 3, (0.12 - y / height) * 6);
        if (zone <= 0 || random(`g${i}`) > 0.6) return null;
        const at = dotsIn + random(`gt${i}`) * 18;
        const o = ramp(frame, [at, at + 4], [0, 1]) * Math.min(1, zone) * (0.5 + 0.5 * Math.sin(frame * 0.4 + i));
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 4.5 * u, height: 4.5 * u, borderRadius: "50%", background: primary, opacity: o * 0.8, boxShadow: `0 0 ${6 * u}px ${primary}` }} />
        );
      })}

      <div
        style={{
          position: "absolute",
          left: bx,
          top: by,
          transform: `scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        {/* the pill: right end centered on the button, running off to the left */}
        <div
          style={{
            position: "absolute",
            right: -btn / 2 - (H - btn) / 2,
            top: -H / 2,
            width: width * 2.2,
            height: H,
            borderRadius: H / 2,
            background: `linear-gradient(180deg, ${mix(bg, secondary, 0.22)}, ${mix(bg, "#000000", 0.25)} 70%, ${mix(bg, primary, 0.15)})`,
            boxShadow: `0 ${H * 0.18}px ${H * 0.5}px rgba(0,0,0,0.55), inset 0 0 ${H * 0.2}px rgba(0,0,0,0.5)`,
            outline: `${10 * u}px solid ${alpha(secondary, 0.16)}`,
            overflow: "hidden",
          }}
        >
          {/* rim lights */}
          <div style={{ position: "absolute", left: 0, right: H * 0.2, top: 0, height: 4 * u, background: `linear-gradient(90deg, transparent, ${alpha(secondary, 0.9)} 70%, ${secondary})`, boxShadow: `0 0 ${24 * u}px ${secondary}` }} />
          <div style={{ position: "absolute", left: 0, right: H * 0.2, bottom: 0, height: 4 * u, background: `linear-gradient(90deg, transparent, ${alpha(primary, 0.9)} 70%, ${primary})`, boxShadow: `0 0 ${24 * u}px ${primary}` }} />
          <div
            style={{
              position: "absolute",
              right: H * 0.98,
              top: 0,
              height: H,
              display: "flex",
              alignItems: "center",
              fontFamily: FONT,
              fontSize,
              fontWeight: 400,
              letterSpacing: -0.01 * fontSize,
              color: mix(text, "#8f9a9c", 0.25),
              whiteSpace: "nowrap",
            }}
          >
            {letters.map((ch, i) => {
              const at = la + ((lb - la) * i) / letters.length;
              const p = ramp(frame, [at, at + 6], [0, 1]);
              return (
                <span key={i} style={{ opacity: p, filter: `blur(${(1 - p) * 10 * u}px)`, display: "inline-block", whiteSpace: "pre" }}>
                  {ch}
                </span>
              );
            })}
          </div>
        </div>
        {/* end-cap glow: thick secondary halo wrapping the right end of the pill */}
        <div style={{ position: "absolute", left: -btn / 2 - (H - btn) / 2 - H * 0.6, top: -H / 2 - 16 * u, width: H * 1.25, height: H + 32 * u, borderRadius: H, border: `${10 * u}px solid ${alpha(secondary, 0.35)}`, borderLeftColor: "transparent", filter: `blur(${10 * u}px)` }} />
        {/* button halo */}
        <div
          style={{
            position: "absolute",
            left: -btn / 2 - 14 * u,
            top: -btn / 2 - 14 * u,
            width: btn + 28 * u,
            height: btn + 28 * u,
            borderRadius: "50%",
            background: `radial-gradient(circle, transparent 60%, ${alpha(primary, 0.55)} 72%, transparent 78%)`,
            filter: `blur(${4 * u}px)`,
          }}
        />
        <div style={{ position: "absolute", left: -btn / 2, top: -btn / 2, transform: `scale(${press})` }}>
          <SendButton size={btn} glow={`0 0 ${40 * u + flash * 80 * u}px ${alpha(primary, 0.35 + flash * 0.5)}`} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
