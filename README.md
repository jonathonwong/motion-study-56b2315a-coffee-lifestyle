# Coffee Lifestyle — 12s vertical motion study (Remotion)

![poster](poster.jpg)

A frame-accurate **Remotion** rebuild of a 12-second vertical brand clip, built as a reference
implementation for a personal motion library. Everything is code — no video assets, no photos,
no third-party brand graphics.

| | |
|---|---|
| Motion clip ID | `56b2315a-852c-409f-9050-3de363328d94` |
| Clip page | https://motionface.cc/?recording=56b2315a-852c-409f-9050-3de363328d94 |
| Reference title (metadata only) | "More than just coffee. @starbucks" |
| Format | 720 × 1280, 30 fps, 361 frames (12.03s), H.264 |
| Stack | Remotion 4 · React 19 · TypeScript |

## What this is

The original is a 12s vertical ad built on five beats: **headline reveal → product trio →
one-line insight → three photo cards → emotional payoff**. The interesting part is not any single
shot — it is the *rhythm*: near-constant 2.2–2.6s beat length, every element entering from below
with a 6–14px rise and a blur burn-in, and a single green ribbon stitching the whole thing together.

This repo rebuilds that rhythm as reusable components, so the timing can be measured, tweaked and
re-used in other edits.

## Timeline (frames @30fps)

| Frames | Beat | Content |
|---|---|---|
| 0–66 | 01 open | Backdrop emblem fades in, green ribbon sweeps in, paper cup rises, headline types in word by word |
| 58–116 | 02 trio | Three cold cups inside a slowly rotating dashed ring, "More than / just coffee", foreground bokeh crown slides in |
| 110–160 | 03 experience | Single insight line, first photo card rises with a small 3D tilt |
| 154–228 | 04–06 cards | Three photo cards in sequence: *Morning routines* / *cozy cafés* / *work sessions*, each enters from below and exits upward |
| 226–272 | 07 wasnt | Cup recentered, "It wasn't" |
| 266–361 | 08 feeling | Cup grows and crops left, "It was / about / the / feeling" staggers in, slow 3.5% push-in, fade out |

## Structure

```
src/
  theme.ts               colors, type, canvas constants
  CoffeeLifestyle.tsx    the timeline (Sequences) + per-beat scenes
  components/
    SirenMark.tsx        hand-drawn circular emblem (background watermark)
    Cup.tsx              white paper cup, CSS + inline SVG
    FrapTrio.tsx         three iced-drink cups, SVG
    Ribbon.tsx           green ribbon, pathLength + dashoffset sweep
    CrownRays.tsx        out-of-focus foreground star, motion depth
    PhotoCard.tsx        rounded shadow card
    CardArt.tsx          procedural "photo" art (gradients + blur + grain)
    Type.tsx             per-word reveal (opacity / translateY / blur)
    Stage.tsx            backdrop, card swaps, caption line
    Grain.tsx            film grain + vignette
    FontFaces.tsx        local font loading with delayRender
public/fonts/            Playfair Display (display serif) + Inter
```

## Run

```bash
npm install
npm run dev                    # Remotion Studio, scrub the timeline
npm run render                 # out/coffee-lifestyle.mp4 (720x1280, h264, crf 18)
npm run still -- --frame=120   # single frame png
```

## Replacing the assets

Three things are intentionally **not** the original assets:

1. **The emblem / logo.** The reference uses a well-known coffee brand mark. Shipping that in a
   public repo is not something this project does, so `SirenMark.tsx` is a hand-drawn vector
   emblem that keeps only the *composition weight* (ring + crown + face + waves) at 4–6% contrast.
2. **The photos.** `CardArt.tsx` renders each "photo" procedurally — layered gradients, gaussian
   blur and `feTurbulence` grain, tuned to the original color temperature (teal crowd / amber café /
   warm desk). Drop real images into `public/` and swap `<CardArt/>` for an `<Img/>` if you have
   rights to them.
3. **The audio.** The reference has a music bed; nothing is bundled here.

Type is Playfair Display italic (display serif) + Inter, both local woff2 under `public/fonts/`,
loaded through `delayRender` so the first frame never renders with a fallback face.

## Timing notes

- Every text line is a `Words` component: per-word `spring` (damping 200, mass 0.4, 18 frames),
  opacity over 10 frames, blur 9px → 0 over 12 frames. Stagger 2–4 frames.
- Cards use damping 180 / mass 0.7 + a 9° `rotateX` settle; exits are linear (12 frames).
- Beat lengths: 66 / 58 / 50 / 26 / 26 / 26 / 46 / 95 frames — i.e. the rhythm is 2.2s, 1.9s,
  1.7s, then three 0.87s cuts, then 1.5s and a 3.2s close.

## License

MIT for the code. The reference clip, the brand, its logo and its photography belong to their
owners; this repository is a technical study, contains none of those assets, and is not
affiliated with or endorsed by the brand.
