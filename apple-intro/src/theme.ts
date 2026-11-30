import { Easing, interpolate, useVideoConfig } from "remotion";
import type { Brief } from "./types";

export const FONT = "Inter, 'Inter Display', system-ui, sans-serif";
export const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";

/** Layout helper: unit = 1px at 1080 on the short side; portrait flag; safe area */
export const useLayout = () => {
  const { width, height } = useVideoConfig();
  const portrait = height > width;
  const u = Math.min(width, height) / 1080;
  // Reels/TikTok UI covers ~250px top and ~350px bottom on 1080x1920
  const safe = portrait
    ? { top: 250 * u, bottom: 350 * u, side: 70 * u }
    : { top: 70 * u, bottom: 70 * u, side: 120 * u };
  return { width, height, portrait, u, safe };
};

export const grad = (b: Brief, angle = 90) =>
  `linear-gradient(${angle}deg, ${b.colors.gradient.join(", ")})`;

export const accent = (b: Brief, i = 0) =>
  b.colors.gradient[i % b.colors.gradient.length];

/** Hex color + alpha (0..1) -> rgba() */
export const alpha = (hex: string, a: number) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

export const ease = Easing.bezier(0.22, 1, 0.36, 1); // easeOutQuint-ish
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const ramp = (
  frame: number,
  [a, b]: [number, number],
  [from, to]: [number, number],
  easing = ease,
) =>
  interpolate(frame, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
