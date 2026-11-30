---
name: product-intro
description: Make a 20-second cinematic product intro video (16:9 and 9:16) in Remotion, shot-for-shot in the style of a premium AI-tool launch intro — 3D cloud of brand words with depth of field and glass stars, a prompt bar that grows out of a dot and types, a macro glide along a huge CTA pill, an extruded 3D logo loader, a giant glowing window that swings up from below while several parts generate at once, a tagline revealed word by word with the logo tile as cursor, and a backlit logo reveal with volumetric rays. Use for "bikin video intro produk", "product intro", "launch teaser", "promo AI tool", "app intro reel", or when the user shares a reference intro with this structure.
---

# Product intro (ask → generate → load → result → tagline → logo)

A Remotion template rebuilt shot by shot from a 19.5 s AI-tool intro (`reference/beats.md` has the
frame-by-frame breakdown). Everything product-specific is one JSON **brief**; all timing is
`template/timeline.json`, shared by the video and the soundtrack script.
Output: 20 s, 30 fps, `Intro-16x9` (1920×1080) and `Intro-9x16` (1080×1920).

## 1. Collect the brief (ask before building)

| Field | Ask for | Notes |
|---|---|---|
| `brandName` | Name, written exactly as the brand writes it | Chip above the prompt + end-card wordmark |
| `prompt` | A question a user would type | ≤ 45 chars; font auto-fits |
| `buttonLabel` | CTA verb | "Generate", "Ask Siri", "Analyze" |
| `result.type` | What the product produces | `code` (blocks typed in parallel), `chat` (answer + cards typed in parallel), `metrics` (KPIs + bars) |
| `tagline` | One-line promise | ≤ 45 chars, stays on one line in 16:9 |
| `ambientWords` | 10-20 words from the product's world | `ambientFont`: `mono` for code keywords, `sans` for feature names |
| `colors` | `bg`, `text`, `primary`, `secondary`, optional `palette` | **Two hues only** (see §4). `palette` only colors the built-in `orb` |
| `logoSrc` / `mark` | Logo file (white/light SVG or PNG, transparent) or built-in `ring`/`hex`/`orb` | File goes in `public/` |
| `footnote` | URL, CTA, or disclaimer | `""` for none |
| `audio` | — | Filename `make_audio.py` writes to `public/`, `""` for silent |

Given only a URL: read the site (hero copy, product names, brand colors) and propose a filled brief.

**Brand safety:** if the brand isn't the user's, it's a labelled concept: disclaimer in `footnote`
("Unofficial concept. Not affiliated with X."), clearly fictional demo data. If the user asks for the real
logo, take it from the brand's own site (e.g. the nav SVG), white, unmodified. The template never rotates
in 2D, recolors or distorts a logo file (only dark-silhouette and 3D turn for the reveal/loader).

## 2. Scaffold and render

```bash
bash .claude/skills/product-intro/scaffold.sh <project-dir>     # copies template/, npm install
cd <project-dir>
# write briefs/<name>.json (start from briefs/example.json); logo into public/
python3 scripts/make_audio.py briefs/<name>.json                # numpy + scipy
npx tsc --noEmit
npx remotion render Intro-16x9 out/<name>-16x9.mp4 --props=briefs/<name>.json --codec=h264 --crf=18
npx remotion render Intro-9x16 out/<name>-9x16.mp4 --props=briefs/<name>.json --codec=h264 --crf=18
```

- `--props` is merged **over** `briefs/example.json`; always write every optional field (`""` = off).
- Needs system fonts **Inter** and **JetBrains Mono** (fallbacks: system-ui / DejaVu Sans Mono).
- No visible Studio in cloud sessions: render a half-scale draft (`--scale=0.5 --crf=22`), pull frames, look, then render final.

## 3. Shot list (seconds, from `timeline.json`)

| # | Shot | Time | What happens | File |
|---|---|---|---|---|
| 1 | World | 0.0-2.9 | Camera flies forward through ~60 brand words + 5 extruded glass stars, real perspective divide, heavy DoF blur on near words. A white dot pops at 0.45 and stretches left into the prompt bar (→1.05); prompt types 1.15-2.65 | `scenes/Ask.tsx`, `components/WordField.tsx` |
| 2 | Focus | 2.9-4.3 | World blurs out in 0.4 s; brand chip (logo + name) above the bar, primary glow below, 4 thin stadium rings, slow push-in | `scenes/Ask.tsx` |
| 3 | Macro CTA | 4.3-6.55 | Hard cut to a huge pill (≈⅓ frame tall) running off the left edge; camera glides left and up; label reveals letter by letter with blur; secondary rim light on top, primary underneath; dot grid flickers in from 5.3; press at 6.05 | `scenes/Generate.tsx` |
| 4 | Loader | 6.55-9.0 | Sky gradient; extruded logo spins 620° in 3D and settles; progress bar with white comet head counts 40→92 %; light comets whip across | `scenes/Loader.tsx` |
| 5 | Result | 7.75-11.45 | Giant glass window shoots up from below **over** the loader, almost flat (rotateX 80°), swings to face camera by 10.8 while several parts generate at once (newest characters glow primary); flies off left at 11.05 | `scenes/Result.tsx`, `components/FreshText.tsx` |
| 6 | Tagline | 11.45-14.75 | Logo tile pops alone, words blur in one at a time with the tile riding along as cursor, tile leaves at 13.95, line smears out at 14.35 | `scenes/Tagline.tsx` |
| 7 | Logo | 14.6-20.0 | Beams converge; volumetric rays burst from **behind** a dark logo silhouette with lit edges over faint drifting words; logo turns white at 16.2, wordmark brightens, rays die by 17, clean hold | `scenes/Logo.tsx` |

Retime only via `timeline.json` (scenes may overlap; later scenes draw on top). Hard cuts, no cross-fades,
except the overlaps listed.

## 4. Style rules (what made the rebuild match the reference)

- **Two hues.** `primary` (words, glows, fresh text, bottom rim) + `secondary` (sky, top rim, panel border). A rainbow kills the look.
- Backgrounds are gradients, not black: `deep` (opening), `sky` (secondary sky on top, primary glow bottom-left), `split` (tagline), pure black (end card).
- Scale is big: prompt bar ≈ ½ frame wide, CTA pill ⅓ frame tall, result window ≈ ¾ × 0.9 of the frame, tagline ~84 px, end logo ~300 px.
- Depth everywhere: perspective-projected word field, extruded stars/logo (stacked layers), 3D-tilted panel, logo tile tilted.
- Things grow out of each other: dot → bar, loader → panel covering it, beams → rays → logo.
- "Generated" text = several regions typing at once, the newest ~7 characters glowing in `primary`.
- Easing: out-quint for entrances, ease-in-out for camera moves (`keys()` helper); typing is linear.
- 9:16: same shots, recomposed (taller word volume, narrower panel with less yaw, footnote above the 350 px bottom UI zone).

## 5. QA (compare against the reference at the same seconds)

Pull frames at `1.0 2.0 3.5 5.75 7.0 8.5 10.75 13.5 15.5 17.5` from both formats and check: words big
and few (not a dust cloud), prompt fully visible, CTA label readable, panel covers the lower half by 8.5,
panel facing camera by 10.75, tagline on one line, rays come from behind the logo, footnote correct.
`ffprobe` both outputs: 20 s, h264 + aac.

## 6. Extending

- New result type: add it to `src/types.ts` and a body in `Result.tsx` driven by `p` (0..1).
- Different length: edit `timeline.json`, keep shot order and ratios; `make_audio.py` follows automatically.
- Voiceover: add `<Audio>` in `Intro.tsx` and lower the music gain in `make_audio.py`.
- Remotion is free for individuals and companies up to 3 people; bigger companies need a company license.
