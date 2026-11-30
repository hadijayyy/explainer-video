#!/usr/bin/env python3
"""Synthesize an original soundtrack + SFX synced to timeline.json and a brief.

usage: python3 scripts/make_audio.py briefs/<name>.json
writes public/<brief.audio>  (needs numpy + scipy)

Layers: dark pad (minor chords), sub pulse from the Generate click, typing
ticks under the prompt/tagline, click on Generate, riser through the loader,
whooshes before every cut, impact + shimmer on the logo hit.
"""
import json, sys, pathlib
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

root = pathlib.Path(__file__).resolve().parent.parent
brief = json.loads(pathlib.Path(sys.argv[1]).read_text())
tl = json.loads((root / "timeline.json").read_text())
cues, scenes = tl["cues"], tl["scenes"]
SR = 48000
dur = tl["total"]
n = int(SR * dur)
out = np.zeros((n, 2))
rng = np.random.default_rng(7)

def add(sig, at, gain=1.0, pan=0.0):
    s = int(at * SR)
    if s >= n: return
    sig = sig[: n - s]
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    out[s : s + len(sig), 0] += sig * gain * l * 1.414
    out[s : s + len(sig), 1] += sig * gain * r * 1.414

def tt(sec): return np.arange(int(sec * SR)) / SR
def lp(x, f): return sosfilt(butter(2, f, "low", fs=SR, output="sos"), x)
def hp(x, f): return sosfilt(butter(2, f, "high", fs=SR, output="sos"), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)

# --- pad: Am9 -> Fmaj7 -> Cmaj7 -> G6, detuned saws through a low-pass
chords = [[110, 220, 261.6, 329.6, 493.9], [87.3, 174.6, 220, 261.6, 329.6],
          [130.8, 196, 246.9, 329.6, 392], [98, 196, 246.9, 293.7, 329.6]]
seg = dur / 4
for i, ch in enumerate(chords):
    x = tt(seg + 1.0)
    sig = np.zeros_like(x)
    for f0 in ch:
        for det in (-0.12, 0.12):
            ph = 2 * np.pi * f0 * (1 + det / 100) * x
            sig += (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.5
    sig = lp(sig, 900 + 500 * i)
    env = np.minimum(x / 0.8, 1) * np.minimum(np.maximum(seg + 1.0 - x, 0) / 0.8, 1)
    add(sig * env, i * seg, 0.018)

# --- sub pulse (heartbeat) from the first beat to the logo
bpm = 120
beat = 60 / bpm
t0 = cues["barDot"]
k = 0
while t0 + k * beat < cues["logoHit"] - 0.1:
    x = tt(0.35)
    add(np.sin(2 * np.pi * (45 + 70 * np.exp(-x * 25)) * x) * np.exp(-x * 9), t0 + k * beat, 0.32)
    if k % 2 == 1:
        h = hp(rng.standard_normal(len(tt(0.06))), 7000) * np.exp(-tt(0.06) * 60)
        add(h, t0 + k * beat, 0.05, pan=0.3)
    k += 1

# --- typing ticks
def ticks(a, b, count, gain=0.08):
    if count <= 0: return
    for i, at in enumerate(np.linspace(a, b, count)):
        x = tt(0.03)
        sig = bp(rng.standard_normal(len(x)), 2500, 6000) * np.exp(-x * 160)
        add(sig, at + rng.uniform(-0.01, 0.01), gain * rng.uniform(0.6, 1.0), pan=rng.uniform(-0.3, 0.3))
ticks(cues["promptTypeStart"], cues["promptTypeEnd"], len(brief["prompt"]))
ticks(cues["taglineTypeStart"], cues["taglineTypeEnd"], len(brief["tagline"].split()), 0.1)

# --- pop when the prompt dot appears + soft sweep while it grows
x = tt(0.25)
add(np.sin(2 * np.pi * (900 - 500 * x / x[-1]) * x) * np.exp(-x * 18), cues["barDot"], 0.12)
x = tt(cues["barGrowEnd"] - cues["barDot"])
add(bp(rng.standard_normal(len(x)), 1500, 7000) * np.sin(np.pi * x / x[-1]) ** 2, cues["barDot"], 0.05)

# --- shimmer while the button label reveals
x = tt(cues["labelRevealEnd"] - cues["labelRevealStart"] + 0.4)
add(np.sin(2 * np.pi * 2637 * x) * np.exp(-x * 3) * np.sin(2 * np.pi * 9 * x) ** 2, cues["labelRevealStart"], 0.03)

# --- click on Generate
x = tt(0.08)
add(bp(rng.standard_normal(len(x)), 1500, 5000) * np.exp(-x * 90) + np.sin(2 * np.pi * 1800 * x) * np.exp(-x * 120) * 0.5,
    cues["generateClick"], 0.35)

# --- riser through the loader
a, b = scenes["loader"]["start"], scenes["loader"]["end"]
x = tt(b - a)
ris = bp(rng.standard_normal(len(x)), 800, 6000) * (x / x[-1]) ** 2
ris += np.sin(2 * np.pi * (200 + 600 * (x / x[-1]) ** 2) * x) * 0.15 * (x / x[-1])
add(ris, a, 0.12)

# --- whooshes before cuts
def whoosh(at, gain=0.14):
    x = tt(0.5)
    env = np.sin(np.pi * x / x[-1]) ** 2
    sig = bp(rng.standard_normal(len(x)), 400, 5000) * env
    add(sig, at - 0.3, gain, pan=-0.4)
    add(sig[::-1] * 0.5, at - 0.3, gain, pan=0.4)
for at in (scenes["generate"]["start"], scenes["loader"]["start"], cues["panelIn"] + 0.15,
           cues["panelExit"] + 0.25, cues["cursorIn"]):
    whoosh(at)
whoosh(cues["taglineExit"] + 0.25, 0.2)

# --- riser from the rays into the logo hit
a, b = cues["raysIn"] - 0.3, cues["logoHit"]
x = tt(b - a)
add(bp(rng.standard_normal(len(x)), 300, 4000) * (x / x[-1]) ** 3, a, 0.16)

# --- logo impact + shimmer
x = tt(2.5)
boom = np.sin(2 * np.pi * (38 + 90 * np.exp(-x * 14)) * x) * np.exp(-x * 2.2)
add(boom, cues["logoHit"], 0.6)
add(lp(rng.standard_normal(len(x)), 2500) * np.exp(-x * 6), cues["logoHit"], 0.12)
for i, f0 in enumerate([1318.5, 1760, 2093, 2637]):
    y = tt(3.0)
    add(np.sin(2 * np.pi * f0 * y) * np.exp(-y * 1.6), cues["logoHit"] + 0.06 * i, 0.03, pan=(-0.5 + i / 3))

# --- master: fades, normalize, soft clip
t = np.arange(n) / SR
fade = np.minimum(t / 0.6, 1) * np.minimum((dur - t) / 1.2, 1)
out *= fade[:, None]
out = np.tanh(out / np.max(np.abs(out)) * 1.2) * 0.89
dest = root / "public" / brief["audio"]
dest.parent.mkdir(exist_ok=True)
wavfile.write(dest, SR, (out * 32767).astype(np.int16))
print(f"wrote {dest}")
