# Hyperframes Composition Brief: Fabula

## Objective
Create a short, quiet, confident launch-style brag video for Fabula, the
shared lending catalogue Material Matters (a Bolzano nonprofit) uses to
lend out its equipment.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — 1920x1080
- Duration: 20 seconds

## Source Material
- Project root: `/Users/samu/Documents/LIB/02_WORK/MaMa_Rent_Platform/fabula/.claude/worktrees/landing-page-branch-55c1c1`
- Primary files read: `CLAUDE.md`, `README.md`, `CHANGELOG.md`,
  `app/app.css` (color tokens, classic + `riso` skin blocks),
  `app/components/state-badge.tsx`, `app/components/logo.tsx`,
  `app/routes/catalogue.tsx`, `app/i18n/dictionaries.ts`
- Product name: Fabula
- Tagline / strongest claim: the loan cycle runs end to end, from catalogue
  to return, and a printed QR tag can hand an object over already
  `APPROVED` and picked up in a single scan.
- Key UI or visual moment to recreate:
  1. The `StateBadge` component — status shown as color + shape + word
     (`● Libero` green, `▪ In uso` red), never color alone.
  2. The QR scan → handover flow (`h.$code.tsx` → `admin.handover.$assetId.tsx`):
     a phone camera locks onto a small square sticker, then a request card
     stamps itself approved-and-picked-up.
  3. The `classic` ↔ `riso` skin toggle (`app.css` `:root` vs
     `:root[data-skin="riso"]`): the same card re-themes instantly — ink-blue
     quiet sans becomes magenta chrome with 2px rules and VG5000/mono type.
  4. The Fabula wordmark: a geometric, blocky "F"-based lettering built from
     literal SVG polygons in `components/logo.tsx`, colored via the
     `--brand` token.
- Copy that must appear verbatim (Italian, matching the project's own voice
  — see `CLAUDE.md`: comments and docs in Italian, UI strings in English by
  default but this project's real audience is the Italian/German-speaking
  association):
  - "Inquadra l'adesivo."
  - "Il prestito degli oggetti di Material Matters."

## Creative Direction
- Tone preset: polished
- Creative direction: a quiet, confident product film for a volunteer-run
  equipment library — no jokes, no hype language, no exclamation marks.
  Confidence comes from restraint: long holds, one idea per scene, generous
  spacing.
- Interpretation: 4 scenes, 4-7s holds, slow crossfades (0.6-0.8s), mixed
  case type, light-to-medium weight, nothing aggressive.
- Angle: This is not a startup pitch — it's an over-engineered tool built
  for a small nonprofit with the care usually reserved for products with
  paying customers: state that's computed and never stored as a lie,
  colorblind-safe status badges, a full audit log, and a switchable visual
  skin. The film treats a volunteer-run lending catalogue with the same
  respect a design studio would give a flagship app, and lets the
  QR-to-handover trick be the one moment that earns a reaction.
- Hook: a catalogue card's status badge morphs live from solid green
  "● Libero" to solid red "▪ In uso" — no caption, the state change itself
  is the opening statement.
- Outro / punchline: the Fabula wordmark settles into `--brand` ink on
  paper; one line beneath it; then silence.
- Avoid:
  - Generic SaaS language ("streamline", "empower", "workflow")
  - Abstract filler visuals (particles, gradients unrelated to the actual
    token palette, stock icons)
  - Any visual redesign not grounded in the project's real tokens/typefaces
  - Exclamation points, urgency language, countdown/sale framing

## Visual Identity
- Background: `--paper` `#edeff2` (light mode; the film stays in light mode
  throughout — the app itself supports dark via `light-dark()`, but a
  single consistent mode reads calmer for a 20s film)
- Text: `--ink` `#16202e`
- Accent: `--accent` `#2e4ea8` (classic skin, ink-blue); Scene 3's `riso`
  half uses `--accent` `#c4005e` and chrome `#e00069`, brand `#ffac00`
- Status colors: `--free` `#15704b` (glyph `●`) → `--out` `#a9383a` (glyph
  `▪`) for the hook's badge morph
- Display font: IBM Plex Sans (classic); VG5000 for the `riso` half of
  Scene 3 (fall back gracefully if the exact webfont isn't available —
  match its geometric, slightly heavy character rather than substituting a
  generic sans)
- Body/label font: IBM Plex Mono
- Visual references from the project:
  - `StateBadge`: solid pill, glyph + word, never color-only
  - Classic skin: thin 1px rules, quiet ink-blue, generous whitespace
  - Riso skin: 2px rules, magenta chrome band across top/bottom, orange
    brand mark, monospace uppercase button labels
  - The Fabula wordmark's blocky geometric letterforms (see
    `app/components/logo.tsx` polygon paths) — angular, constructed from
    squares and right angles, not a script or rounded face

## Storyboard
Use the storyboard in `brag-output/brag-plan.md` as the creative contract.

Scene summary:
1. The catalogue, live — 4.4s — a status badge morphs from green "● Libero"
   to red "▪ In uso" live, on an otherwise static catalogue grid of three
   item cards (a projector, a cordless drill, a folding table). No caption.
2. Scan the tag — 4.5s — phone camera frames a QR sticker on a drill case,
   scan-line locks on, hard cut to a request card stamping "Approved ·
   Picked up"; caption "Inquadra l'adesivo." fades in beneath.
3. Two looks, one toggle — 4.4s — the same request card flips from
   `classic` (ink-blue, thin rules) to `riso` (magenta chrome, 2px rules,
   VG5000/mono) on a single simulated click of a skin switch. No caption.
4. Outro — 6.7s — card dissolves to empty paper; Fabula wordmark settles in
   `--brand` ink; caption "Il prestito degli oggetti di Material Matters."
   fades in and holds; music fades to silence.

## Audio
- Audio role: warm, restrained bed with three minimal accents — nothing
  competes with the on-screen state changes.
- Audio arc: starts low under the silent hook, small swell into Scene 2's
  stamp, settles through Scene 3's toggle, gentle rise and fade-out under
  the Scene 4 wordmark.
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3`
- Music treatment: ~0.22 volume under Scene 1 (no accent on the hook
  itself), slight swell into the Scene 2 stamp, steady through Scene 3,
  fade to silence across the final ~2s of Scene 4. No hard stops or cuts.
- Music cue guidance: bundled preset at
  `assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json`
  (109.96 BPM). Strong cues worth targeting in the 0-25s window: 8.74s,
  13.11s, 17.47s/18.56s. Suggested mapping (soft targets, ±0.15s, drop any
  that hurt readability or pacing):
  - Scene 2 "Approved · Picked up" stamp → near 8.74s
  - Scene 3 skin-flip click → near 13.11s
  - Scene 4 wordmark settle → near 17.47s
- Audio-reactive treatment: subtle — let the paper background's warmth and
  the accent glow on the badge (Scene 1) and wordmark (Scene 4) breathe
  slightly with RMS. No waveform, equalizer, or particle visuals.
- Audio-coupled moments:
  - Scene 1 badge morph — silent, no SFX; music carries it alone
  - Scene 2 QR lock-on — one interface click/select cue at the lock
  - Scene 2 stamp landing — one soft impact cue, beat-targeted at ~8.74s
  - Scene 3 skin-flip click — one switch/toggle cue, beat-targeted at
    ~13.11s
  - Scene 4 wordmark settle — one soft bell/announcement cue, beat-targeted
    at ~17.47s, at reduced volume (this is a quiet close, not a fanfare)
- SFX selection guidance: prefer `interface/select_008` or
  `ui/mouseclick1` for the scan-lock; `impact/impactSoft_medium_00x` for
  the stamp; `ui/switch_00x` or `interface/switch_001` for the skin flip;
  `interface/bong_001` (soft) or a low-volume `impact/impactBell_heavy_000`
  for the outro. Choose exact files after the animation exists.
- SFX analysis guidance: consult the bundled `sfx-analysis.md`/`.json` and
  prefer low high-frequency-risk files — this video has zero comedic or
  chaotic beats, every cue should feel controlled.
- Exact SFX choice: Hyperframes should choose filenames, timestamps,
  density, and volume based on the implemented animation.
- Audio files: copy the chosen music and any Hyperframes-selected SFX into
  `brag-output/composition/assets/`.

## Hyperframes Instructions
Load the composition-building Hyperframes domain skills —
`hyperframes-core` (composition contract + `data-*` timing),
`hyperframes-animation` (motion), `hyperframes-creative` (design spec,
beats, audio-reactive), `hyperframes-keyframes` (seek-safe keyframes), and
`hyperframes-cli` (lint/check/render). `/brag` is its own workflow: do not
enter the `hyperframes` entry-point intent interview and do not route into
its generic promo / launch-video workflow. Prefer native Hyperframes
conventions over anything in `/brag`.

Requirements:
- Show at least one real UI, copy, or visual element from the source
  project (the `StateBadge`, the request card, the wordmark).
- Keep all text readable in the final render — Italian captions get their
  full settled-read floor before any exit.
- Keep the video within 15-25 seconds (target 20s).
- Include the planned music/SFX layer as described above.
- Treat `/brag` audio notes as guidance, not a fixed cue sheet. Choose SFX
  after the visual animation exists.
- Treat music cue metadata as optional timing hints; ignore cues that hurt
  readability, scene pacing, or the product story. Use only 1-3 strong cue
  locks in this 20s video.
- Use SFX to support motion and interaction, with restraint throughout —
  this is a `polished`-tone film, never more than one SFX per scene.
- Honor the planned music fade-out under the final logo hold.
- Consider the Hyperframes audio-reactive workflow for subtle glow/warmth
  breathing on the badge and wordmark; avoid waveform/equalizer visuals,
  musical-note graphics, particle systems, strobing, or heavy pulsing.
- Use local assets for audio and any required runtime/media dependencies.
- Run `hyperframes check` before render — it is brag's single gate.
