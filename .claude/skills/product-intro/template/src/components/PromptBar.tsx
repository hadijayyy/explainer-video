import React from "react";
import { useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { FONT, alpha, accent } from "../theme";

/** Glassy prompt input with attach icon, typed text, blinking caret and send button */
export const PromptBar: React.FC<{ brief: Brief; width: number; u: number; chars: number; big?: boolean }> = ({
  brief,
  width,
  u: u0,
  chars,
  big = false,
}) => {
  const u = big ? u0 * 1.25 : u0;
  const frame = useCurrentFrame();
  const text = brief.prompt.slice(0, Math.max(0, Math.floor(chars)));
  const caretOn = Math.floor(frame / 8) % 2 === 0 || chars < brief.prompt.length;
  const h = 76 * u;
  // shrink the font so the whole prompt always fits on one line
  const textRoom = width - h - 150 * u;
  const fontSize = Math.min(28 * u, textRoom / (brief.prompt.length * 0.53));
  return (
    <div
      style={{
        width,
        height: h,
        borderRadius: h / 2,
        display: "flex",
        alignItems: "center",
        gap: 18 * u,
        padding: `0 ${12 * u}px 0 ${30 * u}px`,
        background: "linear-gradient(180deg, rgba(34,36,46,0.94), rgba(14,15,22,0.94))",
        border: `${1.5 * u}px solid rgba(255,255,255,0.16)`,
        boxShadow: `0 ${20 * u}px ${60 * u}px rgba(0,0,0,0.5), 0 0 ${50 * u}px ${alpha(accent(brief), 0.18)}`,
        backdropFilter: "blur(12px)",
        fontFamily: FONT,
        color: brief.colors.text,
        boxSizing: "border-box",
      }}
    >
      {/* paperclip */}
      <svg width={26 * u} height={26 * u} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" opacity={0.6}>
        <path d="M21 11.5l-8.6 8.6a5 5 0 01-7.1-7.1l8.6-8.6a3.3 3.3 0 014.7 4.7l-8.6 8.6a1.7 1.7 0 01-2.4-2.4l7.9-7.9" />
      </svg>
      <div style={{ flex: 1, fontSize, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", letterSpacing: -0.2 * u }}>
        {text}
        <span style={{ opacity: caretOn ? 1 : 0, color: accent(brief), fontWeight: 300 }}>|</span>
      </div>
      <svg width={22 * u} height={22 * u} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" opacity={0.5}>
        <path d="M6 9l6 6 6-6" />
      </svg>
      <div
        style={{
          width: h - 20 * u,
          height: h - 20 * u,
          borderRadius: "50%",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={26 * u} height={26 * u} viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </div>
    </div>
  );
};
