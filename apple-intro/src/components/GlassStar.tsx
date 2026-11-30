import React from "react";
import { alpha } from "../theme";

/** Four-point star extruded by stacking outlined layers in 3D: reads as glowing glass */
export const GlassStar: React.FC<{ color: string; size: number; u: number; spin: number }> = ({ color, size, u, spin }) => {
  const d = "M50 4 C54 34 66 46 96 50 C66 54 54 66 50 96 C46 66 34 54 4 50 C34 46 46 34 50 4 Z";
  const layers = 6;
  return (
    <div style={{ width: size, height: size, perspective: 600 * u }}>
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          transformStyle: "preserve-3d",
          transform: `rotateX(${spin * 0.8}deg) rotateY(${spin}deg) rotateZ(${spin * 0.4}deg)`,
        }}
      >
        {Array.from({ length: layers }, (_, i) => (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 100 100"
            style={{ position: "absolute", inset: 0, transform: `translateZ(${(i - layers / 2) * size * 0.035}px)`, overflow: "visible" }}
          >
            <path
              d={d}
              fill={i === layers - 1 ? alpha(color, 0.1) : "none"}
              stroke={i === 0 || i === layers - 1 ? color : alpha(color, 0.35)}
              strokeWidth={i === 0 || i === layers - 1 ? 2.2 : 1.2}
              style={{ filter: `drop-shadow(0 0 3px ${alpha(color, 0.9)})` }}
            />
          </svg>
        ))}
      </div>
    </div>
  );
};
