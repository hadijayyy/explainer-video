---
name: product-intro
description: Make a 20-second cinematic product intro video (16:9 and 9:16) in Remotion with the "ask → generate → result → tagline → logo" structure. Floating 3D keywords, a prompt bar that types, a macro CTA click, a loader, a glowing 3D result window (code, chat answer, or metrics), a tagline typed with the logo as cursor, and a light-ray logo reveal with a synced soundtrack. Use for any request like "bikin video intro produk", "product intro", "launch teaser", "promo AI tool", "app intro reel", or when the user shares a reference intro with this structure.
---

# Product intro (ask → generate → result → tagline → logo)

A reusable Remotion template distilled from a 19.5 s AI-tool intro (see `reference/beats.md`).
Everything product-specific lives in one JSON **brief**; timing lives in `template/timeline.json`.
Output: 20 s, 30 fps, `Intro-16x9` (1920×1080) and `Intro-9x16` (1080×1920, Reels safe zone).

## 1. Collect the brief (ask before building)

Ask the user for anything missing. Do not invent a real company's claims.

| Field | What to ask | Notes |
|---|---|---|
| `brandName` | Product / brand name | Shown in the chip above the prompt and as the end-card wordmark |
| `prompt` | One question a user would type | ≤ 45 chars reads best; font auto-shrinks to fit |
| `buttonLabel` | CTA verb | "Generate", "Ask Siri", "Analyze"… 1-2 words |
| `result.type` | What the product produces | `code` (lines typed), `chat` (answer + source cards), `metrics` (KPI tiles + bars) |
| `tagline` | One-line promise | ≤ 45 chars. Use the brand's real tagline only if the user owns it or it is a clearly labelled concept |
| `ambientWords` | 8-16 words from the product's world | Code keywords for dev tools, feature names for apps |
| `colors` | `bg` (near-black), `text`, 2-4 `gradient` colors | From the brand site if given a URL |
| `mark` / `logoSrc` | Logo file (SVG/PNG, transparent) or a built-in mark | Built-ins: `ring`, `hex`, `orb`. A logo file goes in `public/` |
| `footnote` | URL, CTA, or disclaimer under the logo | Required ("Unofficial concept. Not affiliated with X.") when the brand isn't the user's |
| `audio` | — | Filename the audio script writes into `public/` |

If the user gives only a URL, read the site (hero headline, product names, colors) and propose a filled brief for approval.

**Brand safety:** when the brand isn't the user's own, keep it a labelled concept: a disclaimer `footnote`, and demo data (names, numbers) that is clearly fictional. A real logo may be used for such a concept when the user asks for it; get it from the brand's own site (e.g. the inline nav SVG), keep it unmodified, never rotated or recolored (the template enforces this for `logoSrc`).

## 2. Scaffold and render

```bash
bash .claude/skills/product-intro/scaffold.sh <project-dir>      # copies template/, npm install
cd <project-dir>
# write briefs/<name>.json (copy briefs/example.json), drop logo into public/ if any
python3 scripts/make_audio.py briefs/<name>.json                 # -> public/<audio> (numpy + scipy)
npx tsc --noEmit
# check layout with stills before the full render (see QA below)
npx remotion still Intro-16x9 out/check.png --frame=110 --props=briefs/<name>.json --scale=0.5
npx remotion render Intro-16x9 out/<name>-16x9.mp4 --props=briefs/<name>.json --codec=h264 --crf=18
npx remotion render Intro-9x16 out/<name>-9x16.mp4 --props=briefs/<name>.json --codec=h264 --crf=18
```

`--props` is merged **over** `briefs/example.json` (the compositions' defaultProps). Set every optional
field explicitly in a brief (`"footnote": ""`, `"logoSrc": ""`, `"audio": ""` to switch off), or it inherits
the example's value.

No visible Remotion Studio in a cloud session: render stills, look at them, then render MP4s and send them.

## 3. The six beats (seconds, from `timeline.json`)

| # | Beat | Time | What happens | Component |
|---|---|---|---|---|
| 1 | Ask | 0.0-5.2 | 3D depth field of `ambientWords` + glowing built-in marks flying toward camera; prompt bar fades in at 1.3, types 1.8-3.5; at 3.6 the world blurs away, brand chip + soft rings focus the bar | `scenes/Ask.tsx` |
| 2 | Generate | 5.2-6.8 | Macro close-up: the CTA pill slides in from the left edge (cropped on purpose), button pressed at 6.0, ripple + dot field, push-in | `scenes/Generate.tsx` |
| 3 | Loader | 6.8-8.6 | Mark centered (spins if built-in, breathes if real logo), gradient progress bar 0→100 %, orbiting light arcs | `scenes/Loader.tsx` |
| 4 | Result | 8.6-13.2 | Window rises from a steep 3D tilt and settles while content is produced 9.3-12.4 | `scenes/Result.tsx` |
| 5 | Tagline | 13.2-16.4 | Tagline types 13.5-15.1 with the mark as cursor, holds, then streaks/blur exit at 15.9 | `scenes/Tagline.tsx` |
| 6 | Logo | 16.4-20.0 | Conic light rays sweep, mark draws in and lands at 16.9 with a flash, wordmark letter-spacing tightens, footnote | `scenes/Logo.tsx` |

To retime: edit `timeline.json` only (scenes + cues). Both the video and `make_audio.py` read it,
so SFX stay in sync. Keep the total near 20 s; cuts land on the 120 BPM pulse from the click onward.

## 4. Style rules that make it look premium

- Near-black background, two slow drifting brand glows + vignette (`components/Backdrop.tsx`). No flat fills.
- One focal element per beat; everything else is blurred, dim, or gone.
- Depth: blur by distance, scale on a curve (`d²`), perspective tilts on panels. Camera always moving slightly (dolly, push-in).
- Glass UI: dark translucent fills, 1.5 px light borders, colored outer glow from the gradient.
- Easing: `ease` (out-quint) for entrances, `easeInOut` for camera moves; never linear except typing.
- Typing is per character at a steady rate; the caret/cursor blinks only when typing has stopped.
- Text sizes (1080 short side): prompt 28 px (16:9) / 35 px (9:16), answer 42 px, tagline 66/76 px.
- 9:16: content stays inside 250 px top / 350 px bottom; panels get less Z-rotation so they don't clip.

## 5. QA checklist (render stills at these frames, both formats)

`45` words dense, readable, not covering the bar · `110` full prompt visible on one line ·
`183` CTA pill + ripple · `234` loader + mark · `345` result content legible · `444` full tagline ·
`560` logo, wordmark, footnote. Then render, `ffprobe` both files (20 s, h264 + aac), and watch for:
text clipped at frame edges, words covering the prompt, footnote inherited from the example brief.

## 6. Extending

- New result type: add a type to `src/types.ts`, a body component in `Result.tsx`, keep it reading `p` (0..1 progress).
- Different length: change `timeline.json`; keep beat order and ratios.
- Voiceover: add an `<Audio>` in `Intro.tsx` and lower the music (`make_audio.py` master gain).
- Remotion is free for individuals and companies up to 3 people; bigger companies need a company license.
