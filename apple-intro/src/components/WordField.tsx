import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { FONT, MONO, alpha, useLayout } from "../theme";
import { GlassStar } from "./GlassStar";

/**
 * Words (and glass stars) placed in a 3D volume and projected with a real
 * perspective divide while the camera flies forward. Depth of field: words
 * nearer than the focus plane get heavily blurred, far words dim and soft.
 */
export const WordField: React.FC<{
  brief: Brief;
  count?: number;
  speed?: number;
  stars?: number;
  opacity?: number;
  seed?: string;
  fontScale?: number;
}> = ({ brief, count = 58, speed = 1.05, stars = 5, opacity = 1, seed = "w", fontScale = 1 }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const t = frame / 30;
  const F = (portrait ? 0.62 : 0.5) * width; // focal length in px
  const ZR = 7.5; // depth range
  const focus = 2.6;
  const mono = (brief.ambientFont ?? "mono") === "mono";
  const color = brief.colors.primary;
  // slow camera yaw/drift
  const camX = Math.sin(t * 0.35) * 0.25;
  const camY = Math.cos(t * 0.27) * 0.12;

  type Item = { kind: "word" | "star"; i: number; sx: number; sy: number; z: number; label: string };
  const items: Item[] = [];
  const place = (kind: "word" | "star", i: number, label: string) => {
    const X = (random(`${seed}x${kind}${i}`) - 0.5) * (portrait ? 2.6 : 4.4);
    const Y = (random(`${seed}y${kind}${i}`) - 0.5) * (portrait ? 4.6 : 2.5);
    const z0 = random(`${seed}z${kind}${i}`) * ZR;
    const z = ((((z0 - t * speed) % ZR) + ZR) % ZR) + 0.35;
    items.push({ kind, i, z, label, sx: width / 2 + ((X - camX) / z) * F, sy: height / 2 + ((Y - camY) / z) * F });
  };
  for (let i = 0; i < count; i++) place("word", i, brief.ambientWords[i % brief.ambientWords.length]);
  for (let i = 0; i < stars; i++) place("star", i, "");
  items.sort((a, b) => b.z - a.z);

  return (
    <AbsoluteFill style={{ opacity }}>
      {items.map((it) => {
        const s = 1 / it.z;
        const near = Math.max(0, focus - it.z);
        const far = Math.max(0, it.z - focus);
        const blur = near * near * 6 * u + far * 0.7 * u;
        const fadeFar = Math.min(1, (ZR + 0.35 - it.z) / 2.2);
        const fadeNear = Math.min(1, (it.z - 0.35) / 0.5);
        const dim = 0.3 + 0.7 * Math.min(1, s * 2.6);
        const op = fadeFar * fadeNear * dim;
        if (op <= 0.01) return null;
        if (it.kind === "star") {
          const size = 430 * u * s;
          return (
            <div
              key={`s${it.i}`}
              style={{ position: "absolute", left: it.sx, top: it.sy, transform: "translate(-50%,-50%)", opacity: op, filter: `blur(${blur}px)` }}
            >
              <GlassStar color={color} size={size} u={u} spin={t * (28 + it.i * 7) + it.i * 60} />
            </div>
          );
        }
        const fs = 165 * u * s * fontScale * (mono ? 1 : 0.78);
        return (
          <div
            key={`w${it.i}`}
            style={{
              position: "absolute",
              left: it.sx,
              top: it.sy,
              transform: "translate(-50%,-50%)",
              fontFamily: mono ? MONO : FONT,
              fontWeight: mono ? 700 : 700,
              letterSpacing: mono ? 0 : -0.02 * fs,
              fontSize: fs,
              color,
              opacity: op,
              filter: `blur(${blur}px)`,
              textShadow: `0 0 ${0.25 * fs}px ${alpha(color, 0.75)}`,
              whiteSpace: "nowrap",
            }}
          >
            {it.label}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
