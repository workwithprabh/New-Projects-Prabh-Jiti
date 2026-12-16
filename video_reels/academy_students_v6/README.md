# Student ad v6 (HyperFrames rebuild of v5)

Same script, voice (Anika, `voice_anika_v2_fast.mp3`), music bed and facts as v5. Only the picture and the sound design
changed, using what the HyperFrames skills teach. Made 16 Dec 2026. Not yet approved; v5 is still the approved version.

## What changed from v5, and why

| Area | v5 | v6 |
|---|---|---|
| Safe area | Captions (y≈1395), tool/partner strip and the CTA sat in the bottom third, which Instagram covers with the caption, handle and buttons | Every word sits inside Reels' clear area (y 269–1248, x 65–1015), checked by `hyperframes check --safe-zone reels`. The bottom third only holds a drifting logo strip as decoration |
| Partners | In the bottom strip (covered in the app) | On the 86% board as a "Hiring partners" grid |
| Transitions | Every scene slid in from the right the same way | 5 kinds, each with a cause: whip (with motion blur), blur swap, zoom through the phone into the Meet class, colour flood, iris into the CTA |
| Titles | Every banner popped in the same way | Varied: word-by-word blur-in, whole-line blur, grey-to-white, a banner that morphs open; landed titles stay still |
| Idle motion | Floating chips, spinning ring, wobbling trophy and badge, pulsing button | Removed (they read as template). Motion comes from the UI acting, a slow phone turn and the background drift |
| Numbers | ₹299 popped in | ₹299 rolls in like a slot machine on the word |
| Sound | 45 effects, dings, the same whoosh on every cut | 21 effects, each caused by something on screen; 4 whoosh takes rotated; a riser into a bass hit only once, on 86%; no dings. Each effect starts so its first strong hit lands one frame after its picture (measured with `hyperframes audio`) |
| Mix | Music under the voice by sidechain | Music 0.16 under the voice by a volume envelope, up between lines. Rendered file: −14.4 LUFS, true peak −1.1 dB, no clipping (measured, not listened to) |
| End | Film ended 0.9 s after the last word | Holds 1 s more so the closing line and CTA stay 2 s |

## Files

- `index.html`: the whole film (HyperFrames composition). Timings are in the original voice seconds, divided by 1.08 (`T()`).
- `assets/`: images, fonts (Anton, Instrument Serif, Plus Jakarta Sans, all OFL), voice, music, sound effects
  (`sfx/CREDITS.md`: Pixabay licence, free for commercial use; `stamp.mp3`, `coins.mp3` came from v5).
- `student_ad_v6.mp4`: the render (1080×1920, 30 fps, 43.2 s).

## Commands (run in this folder)

```bash
HF="node ~/.claude/plugins/cache/hyperframes/hyperframes/0.10.46/hyperframes/scripts/plugin-cli.mjs"
```

```bash
$HF check --safe-zone reels
```

```bash
$HF snapshot --at 0,5,10,20,30,40
```

```bash
$HF render -o student_ad_v6.mp4 --quality delivery
```

Rendering takes about 4 minutes in a cloud session.

## Open

- The hero pictures are smaller than in v5, since everything now fits the top two thirds. If they feel small, the next
  step is fewer elements per scene, not bigger ones under the app's buttons.
- Remaining check warnings are expected: karaoke captions follow the voice, so a caption word can be lit for under
  0.4 s, and phone screens overlap while they slide.
