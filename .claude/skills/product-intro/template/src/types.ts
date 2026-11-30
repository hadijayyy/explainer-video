export type CodeResult = {
  type: "code";
  /** Small label in the window title chip, e.g. "AI Code Engine" */
  title: string;
  /** Code lines, typed out one character at a time */
  lines: string[];
};

export type ChatResult = {
  type: "chat";
  /** Small label in the window title chip, e.g. "Siri" */
  title: string;
  /** Answer text, streamed word by word */
  answer: string;
  /** Context cards that pop in under the answer */
  sources: { app: string; text: string }[];
};

export type MetricsResult = {
  type: "metrics";
  title: string;
  /** 2-4 KPI tiles that count up */
  stats: { label: string; value: number; prefix?: string; suffix?: string }[];
  /** Bar values 0..1 for the chart that grows in */
  bars: number[];
};

export type Brief = {
  /** Name shown in the chip above the prompt bar and as the end-card wordmark */
  brandName: string;
  /** Text typed into the prompt bar */
  prompt: string;
  /** Label on the big call-to-action pill (reference: "Generate") */
  buttonLabel: string;
  /** Typed in the tagline beat, the mark acts as the cursor */
  tagline: string;
  /** 8-16 short words that float in 3D during the opening beat */
  ambientWords: string[];
  result: CodeResult | ChatResult | MetricsResult;
  colors: {
    /** Page background, keep it near-black */
    bg: string;
    /** Main text color */
    text: string;
    /** 2-4 brand colors, used for glows, borders, progress and rays */
    gradient: string[];
  };
  /** Built-in mark when no logo file is given */
  mark: "ring" | "hex" | "orb";
  /** Optional logo file inside public/, e.g. "logo.svg". Overrides `mark`. */
  logoSrc?: string;
  /** Optional small line under the end-card wordmark (disclaimer, URL, CTA) */
  footnote?: string;
  /** Optional soundtrack file inside public/, made by scripts/make_audio.py */
  audio?: string;
};
