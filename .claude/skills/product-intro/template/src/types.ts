export type CodeResult = {
  type: "code";
  /** Label in the window's title chip, e.g. "AI Code Engine" */
  title: string;
  /**
   * Code lines. Blank lines split the code into blocks. The first line of
   * every block is already on screen; the rest of every block is typed at
   * the same time (parallel), with the newest characters glowing.
   */
  lines: string[];
};

export type ChatResult = {
  type: "chat";
  title: string;
  /** Streams in under the user's prompt bubble, newest words glowing */
  answer: string;
  /** Cards typed in parallel with the answer (label shown, text typed) */
  sources: { app: string; text: string }[];
};

export type MetricsResult = {
  type: "metrics";
  title: string;
  stats: { label: string; value: number; prefix?: string; suffix?: string }[];
  /** Bar heights 0..1 */
  bars: number[];
};

export type Brief = {
  /** Brand name exactly as it should be written (chip + end card) */
  brandName: string;
  /** Typed into the prompt bar */
  prompt: string;
  /** Label of the big call-to-action pill (reference: "Generate") */
  buttonLabel: string;
  /** Revealed word by word, the logo tile acts as the cursor */
  tagline: string;
  /** 10-20 words that fly past the camera in the opening */
  ambientWords: string[];
  /** "mono" for dev tools (code keywords), "sans" for everything else */
  ambientFont?: "mono" | "sans";
  result: CodeResult | ChatResult | MetricsResult;
  colors: {
    /** Base background, near-black with a tint of the brand */
    bg: string;
    /** Main text color */
    text: string;
    /** Brand hue: ambient words, glows, fresh text, bottom rim light */
    primary: string;
    /** Second hue: sky of the gradients, top rim light, panel border */
    secondary: string;
    /** Optional multi-color palette, only used by the built-in "orb" mark */
    palette?: string[];
  };
  /** Built-in mark used when there is no logo file */
  mark: "ring" | "hex" | "orb";
  /** Logo file in public/ (white or light version, transparent). Overrides `mark` */
  logoSrc?: string;
  /** Small line on the end card (URL, CTA, disclaimer). "" = none */
  footnote?: string;
  /** Soundtrack in public/, made by scripts/make_audio.py. "" = silent */
  audio?: string;
};
