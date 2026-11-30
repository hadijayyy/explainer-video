import React from "react";
import { Img, staticFile } from "remotion";
import type { Brief } from "../types";

export type Tone = "white" | "dark" | "brand";

/**
 * The brand mark. A logo file (brief.logoSrc) is used as-is: never recolored
 * except to a dark silhouette for the backlit reveal, never distorted.
 * Built-in marks: ring, hex, orb. `builtin` forces the built-in (decorative).
 */
export const Mark: React.FC<{
  brief: Brief;
  size: number;
  tone?: Tone;
  /** Extra CSS filter, e.g. an edge glow */
  glow?: string;
  builtin?: boolean;
}> = ({ brief, size, tone = "white", glow, builtin = false }) => {
  const { primary, secondary, text } = brief.colors;
  const palette = brief.colors.palette ?? [primary, secondary];
  const id = `m-${brief.mark}-${tone}-${Math.round(size)}`;

  if (brief.logoSrc && !builtin) {
    const toneFilter = tone === "dark" ? "brightness(0.06)" : "";
    return (
      <Img
        src={staticFile(brief.logoSrc)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          display: "block",
          filter: [toneFilter, glow].filter(Boolean).join(" ") || undefined,
        }}
      />
    );
  }

  const fill = tone === "dark" ? "#07090a" : tone === "brand" ? `url(#${id}-lin)` : text;
  const svgStyle = { display: "block", overflow: "visible" as const, filter: glow };
  const defs = (
    <defs>
      <linearGradient id={`${id}-lin`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={primary} />
        <stop offset="1" stopColor={secondary} />
      </linearGradient>
      <radialGradient id={`${id}-orb`} cx="35%" cy="30%" r="80%">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
        {palette.map((c, i) => (
          <stop key={i} offset={0.2 + (0.8 * i) / Math.max(1, palette.length - 1)} stopColor={c} />
        ))}
      </radialGradient>
    </defs>
  );

  if (brief.mark === "orb") {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" style={svgStyle}>
        {defs}
        <circle cx="50" cy="50" r="42" fill={tone === "dark" ? "#07090a" : `url(#${id}-orb)`} />
        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      </svg>
    );
  }
  if (brief.mark === "hex") {
    // three chunky segments of a hexagon with gaps
    const P = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)];
    });
    const seg = (a: number, b: number) => {
      const [x1, y1] = P[a];
      const [x2, y2] = P[b % 6];
      const [x3, y3] = P[(b + 1) % 6];
      return `M${x1} ${y1} L${x2} ${y2} L${x2 + (x3 - x2) * 0.55} ${y2 + (y3 - y2) * 0.55}`;
    };
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" style={svgStyle}>
        {defs}
        {[0, 2, 4].map((k) => (
          <path key={k} d={seg(k, k + 1)} fill="none" stroke={fill} strokeWidth="13" strokeLinejoin="miter" />
        ))}
      </svg>
    );
  }
  // ring
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={svgStyle}>
      {defs}
      <circle cx="50" cy="50" r="38" fill="none" stroke={fill} strokeWidth="13" pathLength={100}
        strokeDasharray="80 100" transform="rotate(-50 50 50)" />
      <circle cx="50" cy="50" r="15" fill={fill} />
    </svg>
  );
};

/** Mark extruded in 3D (stacked layers), rotated around Y. Used by the loader. */
export const Mark3D: React.FC<{ brief: Brief; size: number; rotY: number; rotX?: number; u: number }> = ({
  brief,
  size,
  rotY,
  rotX = 0,
  u,
}) => {
  const layers = 7;
  return (
    <div style={{ perspective: 900 * u, width: size, height: size }}>
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
        }}
      >
        {Array.from({ length: layers }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateZ(${-i * 2.4 * u}px)`,
              filter: i === 0 ? undefined : `brightness(${0.55 - i * 0.05})`,
            }}
          >
            <Mark brief={brief} size={size} tone="white" />
          </div>
        ))}
      </div>
    </div>
  );
};
