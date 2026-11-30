import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Brief, ChatResult, CodeResult, MetricsResult } from "../types";
import { Backdrop } from "../components/Backdrop";
import { Mark } from "../components/Mark";
import { FONT, MONO, accent, alpha, grad, ramp, useLayout, easeInOut } from "../theme";
import { cue } from "../timeline";

/**
 * Beat 5: a glowing window rises out of a steep 3D tilt and settles while its
 * content is produced (code typed / answer streamed / metrics counted up).
 */
export const Result: React.FC<{ brief: Brief; duration: number }> = ({ brief, duration }) => {
  const frame = useCurrentFrame();
  const { width, height, u, portrait } = useLayout();
  const settle = ramp(frame, [0, duration * 0.75], [0, 1], easeInOut);
  const a = cue("resultTypeStart", "result");
  const b = cue("resultTypeEnd", "result");
  const progress = ramp(frame, [a, b], [0, 1], (x) => x);

  const panelW = portrait ? width * 0.86 : Math.min(width * 0.62, 1200 * u);
  const panelH = portrait ? height * 0.46 : height * 0.68;
  const rx = 58 - settle * 44; // tilt back
  const rz = portrait ? -6 + settle * 5 : -16 + settle * 10;
  const ry = portrait ? 0 : 12 - settle * 8;
  const ty = (1 - settle) * height * 0.18;
  const sc = portrait ? 0.9 + settle * 0.1 : 0.92 + settle * 0.14;

  const r = brief.result;
  return (
    <AbsoluteFill>
      <Backdrop brief={brief} intensity={1.1} />
      <AbsoluteFill style={{ perspective: 1800 * u, alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: panelW,
            height: panelH,
            transform: `translateY(${ty}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`,
            borderRadius: 36 * u,
            padding: 2.5 * u,
            background: grad(brief, 135),
            boxShadow: `0 0 ${60 * u}px ${alpha(accent(brief), 0.45)}, 0 0 ${140 * u}px ${alpha(accent(brief, 2), 0.25)}`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 34 * u,
              background: `linear-gradient(160deg, ${alpha("#0d1117", 0.98)}, ${alpha("#05070a", 0.98)})`,
              display: "flex",
              overflow: "hidden",
              fontFamily: FONT,
              color: brief.colors.text,
            }}
          >
            {/* side rail */}
            <div
              style={{
                width: 64 * u,
                borderRight: `${1 * u}px solid rgba(255,255,255,0.08)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 26 * u,
                paddingTop: 28 * u,
              }}
            >
              <Mark brief={brief} size={26 * u} mono />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{ width: 18 * u, height: 18 * u, borderRadius: 5 * u, border: `${2 * u}px solid rgba(255,255,255,0.3)` }} />
              ))}
            </div>
            <div style={{ flex: 1, padding: `${24 * u}px ${34 * u}px`, display: "flex", flexDirection: "column", minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 * u, marginBottom: 26 * u }}>
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <div key={c} style={{ width: 12 * u, height: 12 * u, borderRadius: "50%", background: c, opacity: 0.7 }} />
                ))}
                <div
                  style={{
                    marginLeft: 16 * u,
                    padding: `${6 * u}px ${16 * u}px`,
                    borderRadius: 999,
                    border: `${1.5 * u}px solid ${alpha(accent(brief), 0.5)}`,
                    fontSize: 18 * u,
                    fontWeight: 600,
                    color: alpha(brief.colors.text, 0.85),
                  }}
                >
                  {r.title}
                </div>
              </div>
              {r.type === "code" && <CodeBody brief={brief} r={r} p={progress} />}
              {r.type === "chat" && <ChatBody brief={brief} r={r} p={progress} frame={frame} start={a} />}
              {r.type === "metrics" && <MetricsBody brief={brief} r={r} p={progress} />}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const KW = /\b(const|let|var|function|return|async|await|class|new|import|export|from|if|for|while|def|self|this|type)\b/;

const CodeBody: React.FC<{ brief: Brief; r: CodeResult; p: number }> = ({ brief, r, p }) => {
  const { u } = useLayout();
  const total = r.lines.reduce((s, l) => s + l.length + 1, 0);
  let budget = Math.floor(p * total);
  return (
    <div style={{ fontFamily: MONO, fontSize: 30 * u, lineHeight: 1.6 }}>
      {r.lines.map((line, i) => {
        const shown = line.slice(0, Math.max(0, budget));
        budget -= line.length + 1;
        const typing = budget < 0 && shown.length < line.length + 1 && budget > -line.length - 2;
        return (
          <div key={i} style={{ display: "flex", gap: 24 * u, whiteSpace: "pre" }}>
            <span style={{ color: "rgba(255,255,255,0.25)", width: 30 * u, textAlign: "right" }}>{i + 1}</span>
            <span>
              {shown.split(/(\s+|[(){}.,;=<>])/).map((tok, k) => (
                <span
                  key={k}
                  style={{
                    color: KW.test(tok)
                      ? accent(brief, 1)
                      : /^["'`]/.test(tok)
                        ? accent(brief, 2)
                        : /[(){}]/.test(tok)
                          ? "rgba(255,255,255,0.55)"
                          : alpha(brief.colors.text, 0.92),
                  }}
                >
                  {tok}
                </span>
              ))}
              {typing && <span style={{ background: accent(brief), width: 3 * u, display: "inline-block" }}>&nbsp;</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const ChatBody: React.FC<{ brief: Brief; r: ChatResult; p: number; frame: number; start: number }> = ({
  brief,
  r,
  p,
  frame,
  start,
}) => {
  const { u } = useLayout();
  const { fps } = useVideoConfig();
  const words = r.answer.split(" ");
  const shown = words.slice(0, Math.ceil(p * 1.4 * words.length)).join(" ");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 30 * u }}>
      <div
        style={{
          alignSelf: "flex-end",
          maxWidth: "80%",
          padding: `${16 * u}px ${24 * u}px`,
          borderRadius: 26 * u,
          background: "rgba(255,255,255,0.10)",
          fontSize: 30 * u,
          fontWeight: 500,
        }}
      >
        {brief.prompt}
      </div>
      <div style={{ display: "flex", gap: 18 * u, alignItems: "flex-start" }}>
        <div style={{ flexShrink: 0, marginTop: 4 * u }}>
          <Mark brief={brief} size={52 * u} glow={0.5} rotate={frame * 2} builtin />
        </div>
        <div style={{ fontSize: 42 * u, lineHeight: 1.35, fontWeight: 600, letterSpacing: -0.6 * u }}>{shown}</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14 * u, paddingLeft: 70 * u, marginTop: 10 * u }}>
        {r.sources.map((s, i) => {
          const sp = spring({ frame: frame - start - 30 - i * 8, fps, config: { damping: 14 } });
          return (
            <div
              key={i}
              style={{
                opacity: sp,
                transform: `translateY(${(1 - sp) * 20 * u}px) scale(${0.9 + sp * 0.1})`,
                padding: `${12 * u}px ${18 * u}px`,
                borderRadius: 18 * u,
                border: `${1.5 * u}px solid ${alpha(accent(brief, i), 0.55)}`,
                background: alpha(accent(brief, i), 0.08),
                fontSize: 24 * u,
                maxWidth: 420 * u,
              }}
            >
              <div style={{ fontWeight: 700, color: accent(brief, i), marginBottom: 4 * u }}>{s.app}</div>
              <div style={{ opacity: 0.85 }}>{s.text}</div>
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
    <div style={{ display: "flex", flexDirection: "column", gap: 28 * u, flex: 1 }}>
      <div style={{ display: "flex", gap: 18 * u }}>
        {r.stats.map((s, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              padding: `${18 * u}px ${20 * u}px`,
              borderRadius: 20 * u,
              background: "rgba(255,255,255,0.05)",
              border: `${1.5 * u}px solid rgba(255,255,255,0.1)`,
            }}
          >
            <div style={{ fontSize: 18 * u, opacity: 0.65 }}>{s.label}</div>
            <div style={{ fontSize: 44 * u, fontWeight: 800, color: accent(brief, i), fontVariantNumeric: "tabular-nums" }}>
              {s.prefix ?? ""}
              {Math.round(s.value * Math.min(1, p * 1.3)).toLocaleString("en-US")}
              {s.suffix ?? ""}
            </div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 14 * u }}>
        {r.bars.map((v, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: `${v * 100 * ramp(p, [i / r.bars.length / 2, 0.5 + i / r.bars.length / 2], [0, 1])}%`,
              borderRadius: 10 * u,
              background: grad(brief, 0),
              boxShadow: `0 0 ${18 * u}px ${alpha(accent(brief), 0.4)}`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
