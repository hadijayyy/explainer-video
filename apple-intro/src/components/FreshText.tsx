import React from "react";
import { alpha } from "../theme";

/**
 * Text typed up to `shown` characters. The newest `tail` characters glow in
 * the brand color (the "just generated" look), older text is plain.
 */
export const FreshText: React.FC<{
  text: string;
  shown: number;
  color: string;
  base: string;
  tail?: number;
  caret?: boolean;
}> = ({ text, shown, color, base, tail = 7, caret = false }) => {
  const n = Math.max(0, Math.min(text.length, Math.floor(shown)));
  const typing = n > 0 && n < text.length;
  const cut = typing ? Math.max(0, n - tail) : n;
  return (
    <>
      <span style={{ color: base }}>{text.slice(0, cut)}</span>
      <span style={{ color, textShadow: `0 0 0.5em ${alpha(color, 0.8)}` }}>{text.slice(cut, n)}</span>
      {caret && typing && <span style={{ color, opacity: 0.9 }}>▍</span>}
    </>
  );
};
