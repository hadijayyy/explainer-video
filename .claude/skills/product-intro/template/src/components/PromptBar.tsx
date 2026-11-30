import React from "react";
import { useCurrentFrame } from "remotion";
import type { Brief } from "../types";
import { FONT, alpha, mix } from "../theme";

export const SendButton: React.FC<{ size: number; glow?: string }> = ({ size, glow }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      flexShrink: 0,
      background: "radial-gradient(circle at 40% 30%, #ffffff 0%, #f1f3f3 55%, #c9cfd0 100%)",
      boxShadow: `inset 0 -${size * 0.06}px ${size * 0.12}px rgba(0,0,0,0.25), 0 ${size * 0.04}px ${size * 0.15}px rgba(0,0,0,0.5)${glow ? `, ${glow}` : ""}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <svg width={size * 0.42} height={size * 0.42} viewBox="0 0 24 24" fill="none" stroke="#141818" strokeWidth="2.2" strokeLinecap="round">
      <path d="M12 20V4M5 11l7-7 7 7" />
    </svg>
  </div>
);

/**
 * Dark glass prompt input. `grow` 0..1 expands it out of the send button
 * (right edge fixed), `chars` types the prompt.
 */
export const PromptBar: React.FC<{ brief: Brief; width: number; height: number; chars: number; grow?: number }> = ({
  brief,
  width,
  height,
  chars,
  grow = 1,
}) => {
  const frame = useCurrentFrame();
  const btn = height * 0.62;
  const w = btn + (width - btn) * grow;
  const pad = (height - btn) / 2;
  const fontSize = Math.min(height * 0.33, (width - height * 2.6) / (brief.prompt.length * 0.52));
  const typing = chars < brief.prompt.length;
  const caret = typing || Math.floor(frame / 9) % 2 === 0;
  return (
    <div style={{ width, height, display: "flex", justifyContent: "flex-end" }}>
      <div
        style={{
          width: w + pad * 2,
          height,
          borderRadius: height / 2,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          gap: height * 0.22,
          padding: `0 ${pad}px 0 ${height * 0.34}px`,
          background: `linear-gradient(180deg, ${mix(brief.colors.bg, "#ffffff", 0.09)}, ${mix(brief.colors.bg, "#000000", 0.2)})`,
          border: `${Math.max(1, height * 0.014)}px solid rgba(255,255,255,${0.1 * grow + 0.04})`,
          boxShadow: `0 ${height * 0.25}px ${height * 0.7}px rgba(0,0,0,0.6), 0 0 ${height * 0.5}px ${alpha(brief.colors.primary, 0.12)}`,
          overflow: "hidden",
          fontFamily: FONT,
          color: brief.colors.text,
        }}
      >
        <div style={{ opacity: grow, display: "flex", alignItems: "center", gap: height * 0.2, flex: 1, minWidth: 0 }}>
          <svg width={height * 0.28} height={height * 0.28} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" opacity={0.75} style={{ flexShrink: 0 }}>
            <path d="M21 11.5l-8.6 8.6a5 5 0 01-7.1-7.1l8.6-8.6a3.3 3.3 0 014.7 4.7l-8.6 8.6a1.7 1.7 0 01-2.4-2.4l7.9-7.9" />
          </svg>
          <div style={{ flex: 1, fontSize, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", letterSpacing: -0.01 * fontSize }}>
            {brief.prompt.slice(0, Math.max(0, Math.floor(chars)))}
            <span style={{ opacity: caret ? 0.9 : 0, fontWeight: 300 }}>|</span>
          </div>
          <svg width={height * 0.22} height={height * 0.22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" opacity={0.6} style={{ flexShrink: 0 }}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
        <SendButton size={btn} />
      </div>
    </div>
  );
};
