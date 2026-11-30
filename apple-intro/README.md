# Apple Intelligence intro (unofficial concept)

Demo of the `product-intro` skill (`.claude/skills/product-intro/`). 20 s, 16:9 and 9:16.

- Renders: `out/apple-intelligence-16x9.mp4`, `out/apple-intelligence-9x16.mp4`
- Brief: `briefs/apple.json`

> Fan-made concept, not affiliated with or endorsed by Apple Inc. The Apple logo (taken from the
> apple.com navigation SVG) and the "Apple Intelligence", "Siri" names are trademarks of Apple Inc.
> The tagline "Truly helpful. Truly yours." is from apple.com/apple-intelligence. The conversation
> (Maya, Lumière, dinner) is fictional demo data.

Rebuild:

```bash
npm install
python3 scripts/make_audio.py briefs/apple.json
npx remotion render Intro-16x9 out/apple-intelligence-16x9.mp4 --props=briefs/apple.json --codec=h264 --crf=18
npx remotion render Intro-9x16 out/apple-intelligence-9x16.mp4 --props=briefs/apple.json --codec=h264 --crf=18
```
