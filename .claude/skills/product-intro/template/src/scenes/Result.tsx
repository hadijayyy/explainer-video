import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Brief, ChatResult, CodeResult, MetricsResult } from "../types";
import { Backdrop } from "../components/Backdrop";
import { FreshText } from "../components/FreshText";
import { Mark } from "../components/Mark";
import { FONT, MONO, alpha, keys, mix, ramp, useLayout } from "../theme";
import { cue, f } from "../timeline";

/**
 * 7.75-11.45s. A huge glass window shoots up from below over the loader,
 * lying almost flat, then the camera swings round until it faces us while
 * several parts of it are generated at once. Then it flies off to the left.
 */
export const Result: React.FC<{ brief: Brief; duration: number }> = ({ brief, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const { primary, secondary, bg } = brief.colors;
  const a = cue("resultTypeStart", "result");
  const b = cue("resultTypeEnd", "result");
  const exit = cue("panelExit", "result");
  const p = ramp(frame, [a, b], [0, 1], (x) => x);

  const T = [0, f(0.3), f(1.3), f(2.3), exit - f(0.2), exit, duration];
  const ty = keys(frame, T, [0.5, 0.24, 0.1, 0.03, 0.0, 0.0, 0.22]) * height;
  const tx = keys(frame, T, [0, 0, 0, 0, 0, 0, -0.42]) * width;
  const rx = keys(frame, T, [80, 74, 55, 30, 10, 8, 14]);
  const ry = keys(frame, T, [0, -2, -6, -10, -14, -16, -42]) * (portrait ? 0.5 : 1);
  const rz = keys(frame, T, [-4, -7, -9, -6, -3, -2, 5]);
  const sc = keys(frame, T, [1.08, 1.06, 1.02, 1.0, 0.97, 0.96, 0.7]);
  const blur = keys(frame, T, [16, 3, 0, 0, 0, 0, 14]) * u;
  const bgIn = ramp(frame, [f(0.9), f(1.25)], [0, 1]);

  const W = portrait ? width * 0.92 : width * 0.76;
  const H = portrait ? height * 0.6 : height * 0.9;
  const r = brief.result;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: bgIn }}>
        <Backdrop brief={brief} variant="sky" drift={3} />
      </AbsoluteFill>
      <AbsoluteFill style={{ perspective: 1500 * u, perspectiveOrigin: "50% 35%", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: W,
            height: H,
            transform: `translate(${tx}px, ${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`,
            filter: `blur(${blur}px)`,
            borderRadius: 52 * u,
            padding: 3 * u,
            background: `linear-gradient(200deg, ${secondary}, ${alpha(secondary, 0.3)} 35%, ${alpha(primary, 0.35)} 60%, ${primary})`,
            boxShadow: `0 0 ${40 * u}px ${alpha(primary, 0.55)}, 0 0 ${110 * u}px ${alpha(secondary, 0.35)}`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 50 * u,
              background: `linear-gradient(170deg, ${mix(bg, "#000000", 0.2)}, #020303)`,
              display: "flex",
              overflow: "hidden",
              fontFamily: FONT,
              color: brief.colors.text,
            }}
          >
            <Toolbar brief={brief} />
            <div style={{ flex: 1, padding: `${30 * u}px ${36 * u}px`, display: "flex", flexDirection: "column", minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 * u, marginBottom: 22 * u }}>
                <svg width={24 * u} height={24 * u} viewBox="0 0 12 12" fill={alpha("#ffffff", 0.55)}>
                  {[0, 1, 2].flatMap((x) => [0, 1, 2].map((y) => <circle key={`${x}${y}`} cx={2 + x * 4} cy={2 + y * 4} r="1" />))}
                </svg>
                <div
                  style={{
                    padding: `${5 * u}px ${14 * u}px`,
                    borderRadius: 999,
                    border: `${1.5 * u}px solid rgba(255,255,255,0.25)`,
                    fontSize: 20 * u,
                    fontWeight: 500,
                    color: alpha(brief.colors.text, 0.85),
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.title} <span style={{ opacity: 0.5, marginLeft: 6 * u }}>×</span>
                </div>
              </div>
              {r.type === "code" && <CodeBody brief={brief} r={r} p={p} />}
              {r.type === "chat" && <ChatBody brief={brief} r={r} p={p} />}
              {r.type === "metrics" && <MetricsBody brief={brief} r={r} p={p} />}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Toolbar: React.FC<{ brief: Brief }> = ({ brief }) => {
  const { u } = useLayout();
  const s = 24 * u;
  const stroke = alpha("#ffffff", 0.6);
  const icons = [
    <circle key="a" cx="12" cy="12" r="7" />,
    <path key="b" d="M12 5v14M5 12h14" />,
    <path key="c" d="M19 12a7 7 0 11-2-5M19 4v4h-4" />,
    <path key="d" d="M7 4h10v16H7zM7 9h10" />,
    <path key="e" d="M15 6l-6 6 6 6" />,
    <path key="f" d="M8 15a3 3 0 110-6 3 3 0 010 6zM11 12h9M17 12v3" />,
  ];
  return (
    <div style={{ width: 84 * u, borderRight: `${1.5 * u}px solid rgba(255,255,255,0.12)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 * u, paddingTop: 40 * u }}>
      <Mark brief={brief} size={30 * u} tone="white" />
      {icons.map((ic, i) => (
        <svg key={i} width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
          {ic}
        </svg>
      ))}
    </div>
  );
};

/** Blocks split by blank lines; first line of each block pre-typed, the rest typed in parallel */
const CodeBody: React.FC<{ brief: Brief; r: CodeResult; p: number }> = ({ brief, r, p }) => {
  const { u, portrait } = useLayout();
  const blocks: number[][] = [];
  let cur: number[] = [];
  r.lines.forEach((l, i) => {
    if (l.trim() === "") {
      if (cur.length) blocks.push(cur);
      cur = [];
    } else cur.push(i);
  });
  if (cur.length) blocks.push(cur);
  const shown = new Map<number, number>();
  blocks.forEach((blk, k) => {
    shown.set(blk[0], 1e9);
    const rest = blk.slice(1);
    const total = rest.reduce((s, i) => s + r.lines[i].length, 0);
    const start = k * 0.08;
    let budget = Math.max(0, (p - start) / (1 - start)) * total;
    rest.forEach((i) => {
      shown.set(i, budget);
      budget -= r.lines[i].length;
    });
  });
  const rows = Math.max(r.lines.length, portrait ? 16 : 21);
  const fs = (portrait ? 26 : 27) * u;
  return (
    <div style={{ fontFamily: MONO, fontSize: fs, lineHeight: 1.5, fontStyle: "italic" }}>
      {Array.from({ length: rows }, (_, i) => {
        const line = r.lines[i] ?? "";
        return (
          <div key={i} style={{ display: "flex", gap: 26 * u, whiteSpace: "pre", height: fs * 1.5 }}>
            <span style={{ color: "rgba(255,255,255,0.35)", width: 34 * u, textAlign: "right", fontStyle: "normal" }}>{i + 1}</span>
            <span>
              <FreshText text={line} shown={shown.get(i) ?? 0} color={brief.colors.primary} base={alpha(brief.colors.text, 0.9)} />
            </span>
          </div>
        );
      })}
    </div>
  );
};

const ChatBody: React.FC<{ brief: Brief; r: ChatResult; p: number }> = ({ brief, r, p }) => {
  const { u, portrait } = useLayout();
  const s = portrait ? 0.9 : 1;
  const ans = Math.min(1, p * 1.15) * r.answer.length;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 34 * u * s, flex: 1 }}>
      <div
        style={{
          alignSelf: "flex-end",
          maxWidth: "75%",
          padding: `${16 * u}px ${26 * u}px`,
          borderRadius: 28 * u,
          background: "rgba(255,255,255,0.09)",
          border: `${1.5 * u}px solid rgba(255,255,255,0.1)`,
          fontSize: 30 * u * s,
          fontWeight: 500,
        }}
      >
        {brief.prompt}
      </div>
      <div style={{ display: "flex", gap: 22 * u, alignItems: "flex-start" }}>
        <div style={{ flexShrink: 0, marginTop: 6 * u, filter: `drop-shadow(0 0 ${14 * u}px ${alpha(brief.colors.primary, 0.6)})` }}>
          <Mark brief={brief} size={58 * u * s} tone="brand" builtin />
        </div>
        <div style={{ fontSize: 46 * u * s, lineHeight: 1.3, fontWeight: 600, letterSpacing: -0.8 * u }}>
          <FreshText text={r.answer} shown={ans} color={brief.colors.primary} base={brief.colors.text} tail={12} />
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 18 * u, paddingLeft: 80 * u * s }}>
        {r.sources.map((src, i) => {
          const q = Math.max(0, Math.min(1, (p - 0.15 - i * 0.1) / 0.6));
          return (
            <div
              key={i}
              style={{
                opacity: Math.min(1, q * 6),
                padding: `${16 * u}px ${22 * u}px`,
                borderRadius: 22 * u,
                border: `${1.5 * u}px solid ${alpha(i % 2 ? brief.colors.secondary : brief.colors.primary, 0.55)}`,
                background: alpha(i % 2 ? brief.colors.secondary : brief.colors.primary, 0.07),
                fontSize: 26 * u * s,
                minWidth: 220 * u,
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 6 * u, opacity: 0.95 }}>{src.app}</div>
              <div style={{ opacity: 0.92, whiteSpace: "nowrap" }}>
                <FreshText text={src.text} shown={q * src.text.length} color={brief.colors.primary} base={alpha(brief.colors.text, 0.85)} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MetricsBody: React.FC<{ brief: Brief; r: MetricsResult; p: number }> = ({ brief, r, p }) => {
  const { u } = useLayout();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 30 * u, flex: 1 }}>
      <div style={{ display: "flex", gap: 20 * u }}>
        {r.stats.map((s, i) => (
          <div key={i} style={{ flex: 1, padding: `${20 * u}px ${24 * u}px`, borderRadius: 22 * u, background: "rgba(255,255,255,0.05)", border: `${1.5 * u}px solid rgba(255,255,255,0.12)` }}>
            <div style={{ fontSize: 22 * u, opacity: 0.65 }}>{s.label}</div>
            <div style={{ fontSize: 56 * u, fontWeight: 800, color: i === 0 ? brief.colors.primary : brief.colors.text, fontVariantNumeric: "tabular-nums", textShadow: i === 0 ? `0 0 20px ${alpha(brief.colors.primary, 0.6)}` : undefined }}>
              {s.prefix ?? ""}
              {Math.round(s.value * Math.min(1, p * 1.3)).toLocaleString("en-US")}
              {s.suffix ?? ""}
            </div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 16 * u }}>
        {r.bars.map((v, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: `${v * 100 * Math.max(0, Math.min(1, (p - i * 0.06) * 1.6))}%`,
              borderRadius: 12 * u,
              background: `linear-gradient(0deg, ${alpha(brief.colors.primary, 0.15)}, ${brief.colors.primary})`,
              boxShadow: `0 0 ${20 * u}px ${alpha(brief.colors.primary, 0.45)}`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
