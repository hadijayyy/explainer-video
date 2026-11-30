import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { Mark } from "../components/Mark";
import { WordField } from "../components/WordField";
import { FONT, alpha, ramp, useLayout, easeInOut } from "../theme";
import { cue } from "../timeline";

/**
 * 14.6-20s. Beams converge, then volumetric rays burst from behind the logo
 * (a dark silhouette with lit edges) over faint drifting words; the logo turns
 * white, wordmark brightens, rays die, clean end card holds.
 */
export const Logo: React.FC<{ brief: Brief }> = ({ brief }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const { primary, text } = brief.colors;
  const raysIn = cue("raysIn", "logo");
  const hit = cue("logoHit", "logo");
  const raysOut = cue("raysOut", "logo");

  const bgIn = ramp(frame, [0, 5], [0, 1]);
  const conv = ramp(frame, [0, raysIn + 2], [0, 1], (x) => x);
  const rays = ramp(frame, [raysIn - 2, raysIn + 8], [0, 1]) * ramp(frame, [hit + 2, raysOut + 6], [1, 0]);
  const toWhite = ramp(frame, [hit - 4, hit + 6], [0, 1], easeInOut);
  const rotY = ramp(frame, [raysIn - 4, hit], [-38, 0], easeInOut);
  const edge = ramp(frame, [raysIn, raysIn + 6], [0, 1]) * ramp(frame, [hit + 6, raysOut + 10], [1, 0]);
  const words = ramp(frame, [raysIn - 4, raysIn + 6], [0, 1]) * ramp(frame, [hit, raysOut], [1, 0]);
  const wm = ramp(frame, [raysIn + 4, raysIn + 14], [0, 0.28]) + ramp(frame, [hit, hit + 10], [0, 0.72]);
  const foot = ramp(frame, [raysOut + 6, raysOut + 20], [0, 1]);

  const logo = (portrait ? 280 : 300) * u;
  const cx = width / 2;
  const cy = height * 0.46;
  const R = Math.hypot(width, height);

  return (
    <AbsoluteFill style={{ background: "#000", opacity: bgIn }}>
      <AbsoluteFill style={{ opacity: words * 0.2, filter: `blur(${2.5 * u}px)` }}>
        <WordField brief={brief} count={50} speed={0.35} stars={0} seed="end" fontScale={0.42} />
      </AbsoluteFill>

      {/* converging beams */}
      {conv < 1 &&
        Array.from({ length: 6 }, (_, i) => {
          const ang = (-30 + i * 14 + random(`b${i}`) * 8) * (Math.PI / 180);
          const d = (1 - conv) * R * 0.6 + 40 * u;
          const len = R * 0.22;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: cx + Math.cos(ang) * d,
                top: cy + Math.sin(ang) * d,
                width: len,
                height: 5 * u,
                transformOrigin: "0 50%",
                transform: `rotate(${(ang * 180) / Math.PI}deg)`,
                background: `linear-gradient(90deg, ${primary}, transparent)`,
                boxShadow: `0 0 ${16 * u}px ${primary}`,
                opacity: Math.sin(conv * Math.PI) * 0.9,
                filter: `blur(${1.5 * u}px)`,
              }}
            />
          );
        })}

      {/* volumetric rays from behind the logo */}
      <AbsoluteFill style={{ opacity: rays, mixBlendMode: "screen" }}>
        {Array.from({ length: 7 }, (_, i) => {
          const base = (i / 7) * 360 + random(`r${i}`) * 35 + frame * 0.45;
          const spread = 9 + random(`rs${i}`) * 12;
          const len = R * (0.35 + random(`rl${i}`) * 0.4);
          const strength = 0.35 + random(`ro${i}`) * 0.5;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: cx,
                top: cy,
                width: len,
                height: len,
                transformOrigin: "0 0",
                transform: `rotate(${base}deg)`,
                background: `linear-gradient(90deg, ${alpha(primary, 0.9 * strength)}, ${alpha(primary, 0.22 * strength)} 45%, transparent 85%)`,
                clipPath: `polygon(0 0, 100% ${-Math.tan((spread * Math.PI) / 180) * 100}%, 100% ${Math.tan((spread * Math.PI) / 180) * 100}%)`,
                filter: `blur(${22 * u}px)`,
              }}
            />
          );
        })}
        <div style={{ position: "absolute", left: cx - logo * 0.7, top: cy - logo * 0.7, width: logo * 1.4, height: logo * 1.4, borderRadius: "50%", background: `radial-gradient(circle, ${alpha(primary, 0.45)}, transparent 60%)`, filter: `blur(${30 * u}px)` }} />
      </AbsoluteFill>

      {/* logo: dark silhouette with lit edge -> white */}
      <div style={{ position: "absolute", left: cx - logo / 2, top: cy - logo / 2, perspective: 1000 * u }}>
        <div style={{ position: "relative", width: logo, height: logo, transform: `rotateY(${rotY}deg)` }}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - toWhite }}>
            <Mark brief={brief} size={logo} tone="dark" glow={`drop-shadow(0 0 ${3 * u}px ${primary}) drop-shadow(0 0 ${14 * u * edge}px ${alpha(primary, 0.9)})`} />
          </div>
          <div style={{ position: "absolute", inset: 0, opacity: toWhite }}>
            <Mark brief={brief} size={logo} tone="white" glow={edge > 0.02 ? `drop-shadow(0 0 ${10 * u * edge}px ${alpha(primary, edge)})` : undefined} />
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: cy + logo / 2 + 46 * u,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: (portrait ? 60 : 56) * u,
          fontWeight: 700,
          letterSpacing: -0.01 * 56 * u,
          color: text,
          opacity: wm,
        }}
      >
        {brief.brandName}
      </div>
      {brief.footnote ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: (portrait ? 380 : 70) * u, textAlign: "center", fontFamily: FONT, fontSize: 22 * u, color: alpha(text, 0.45), opacity: foot }}>
          {brief.footnote}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
