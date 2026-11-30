import React from "react";
import { Img, staticFile } from "remotion";
import type { Brief } from "../types";

/**
 * Brand mark. Uses brief.logoSrc when given, otherwise one of the built-in
 * generic marks. `draw` (0..1) animates the stroke for the logo reveal.
 */
export const Mark: React.FC<{
  brief: Brief;
  size: number;
  draw?: number;
  rotate?: number;
  glow?: number;
  mono?: boolean;
  /** Force the built-in mark even when a logo file is set (decorative uses) */
  builtin?: boolean;
}> = ({ brief, size, draw = 1, rotate = 0, glow = 0, mono = false, builtin = false }) => {
  const id = `g-${brief.mark}-${Math.round(size)}`;
  const stops = brief.colors.gradient;
  const color = mono ? brief.colors.text : `url(#${id})`;
  const shadow =
    glow > 0
      ? `drop-shadow(0 0 ${size * 0.12 * glow}px ${stops[0]}) drop-shadow(0 0 ${size * 0.3 * glow}px ${stops[stops.length - 1]})`
      : undefined;

  if (brief.logoSrc && !builtin) {
    // Real logos are never rotated or recolored: `rotate` becomes a gentle
    // breathing scale and `draw` a blur/opacity reveal.
    const breathe = 1 + Math.sin(rotate / 40) * 0.04 * Math.min(1, Math.abs(rotate));
    return (
      <Img
        src={staticFile(brief.logoSrc)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          transform: `scale(${breathe * (0.85 + 0.15 * draw)})`,
          opacity: draw,
          filter: [shadow, draw < 1 ? `blur(${(1 - draw) * size * 0.08}px)` : ""].filter(Boolean).join(" ") || undefined,
          display: "block",
        }}
      />
    );
  }

  const defs = (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        {stops.map((c, i) => (
          <stop key={i} offset={i / Math.max(1, stops.length - 1)} stopColor={c} />
        ))}
      </linearGradient>
      <radialGradient id={`${id}-orb`} cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="0.25" stopColor={stops[0]} />
        <stop offset="0.6" stopColor={stops[Math.floor(stops.length / 2)]} />
        <stop offset="1" stopColor={stops[stops.length - 1]} />
      </radialGradient>
    </defs>
  );
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    style: { transform: `rotate(${rotate}deg)`, filter: shadow, overflow: "visible" as const },
  };

  if (brief.mark === "orb") {
    const r = 34 * (0.4 + 0.6 * draw);
    return (
      <svg {...common}>
        {defs}
        <circle cx="50" cy="50" r={r} fill={mono ? brief.colors.text : `url(#${id}-orb)`} opacity={draw} />
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke={color}
          strokeWidth="3"
          pathLength={100}
          strokeDasharray={`${draw * 100} 100`}
          strokeLinecap="round"
          opacity={0.9}
        />
      </svg>
    );
  }

  if (brief.mark === "hex") {
    // Open hexagon with a gap, stroked
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${50 + 40 * Math.cos(a)},${50 + 40 * Math.sin(a)}`;
    });
    return (
      <svg {...common}>
        {defs}
        <polyline
          points={[...pts, pts[0]].join(" ")}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${draw * 88} 100`}
          strokeDashoffset={-4}
        />
      </svg>
    );
  }

  // ring: two concentric arcs
  return (
    <svg {...common}>
      {defs}
      <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="11" pathLength={100}
        strokeDasharray={`${draw * 78} 100`} strokeLinecap="round" transform="rotate(-60 50 50)" />
      <circle cx="50" cy="50" r="18" fill={color} opacity={draw} />
    </svg>
  );
};
