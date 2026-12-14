# Brag Plan: Fabula

## What is this app?
Fabula is the shared lending catalogue for Material Matters, a Bolzano
nonprofit: anyone can browse what's available and when, members request a
loan by picking dates, admins approve, and pickup/return is tracked
per-object — down to scanning a printed QR tag to hand an object over
already approved and picked up, in one motion.

## The angle
This is not a startup pitch — it's a quietly over-engineered tool built for
a small nonprofit, with the kind of care usually reserved for products with
paying customers: real-time availability that's never stored as a lie,
shape-plus-color status badges for colorblind readers, a full audit log, and
a switchable visual skin. The angle is a calm, confident product film that
treats a volunteer-run tool-lending catalogue with the same respect a design
studio would give a flagship app — and lets the QR-to-handover trick be the
one moment that makes people say "wait, it does *that*?"

## Hook (first 2-3 seconds)
A close crop on the catalogue grid: three item cards, each carrying a
status pill. One pill is mid-transition — the dot and shape morph from a
solid green "●  Libero" to a red "▪  In uso" as if the object were just
picked up, live, no page reload. No copy yet. The state change itself is
the hook.

## Key moments (the middle)
- **The QR handover.** A phone frames a small square sticker on a
  physical object; a thin scan-line locks onto it, and the screen cuts to
  a request card stamping itself "Approved · Picked up" in one beat — no
  form, no separate approval step.
- **Two skins, one toggle.** The exact same screen re-skins instantly:
  `classic` (ink-blue, quiet sans) becomes `riso` (magenta chrome, thick
  2px rules, VG5000 mono) with a single click from the profile menu — same
  data, entirely different personality.
- **The admin inbox that empties itself.** Fabula's admin home ("Il
  Centro") collapses its own sections when there's nothing left: unread
  messages, pending approvals, and today's agenda — down to one quiet line
  when the queue is clear.

## Outro / punchline
Hold on the Fabula wordmark (the literal blocky "F" built from the app's
own geometric icon) settling into `--brand` ink on paper. One line beneath
it, then silence: the product name, then what it's for.

## User flow worth showing
Entry → key action → result, centered on the QR handover, because it's the
single most demonstrable and specific thing this app can do that a generic
catalogue app cannot:
1. **Entry:** an admin opens the scanner and frames a QR sticker stuck to
   a physical object in the storage room.
2. **Key action:** the tag decodes, the admin picks who's taking it and
   until when.
3. **Result:** the loan already exists as `APPROVED` with the item marked
   picked up — the three-step ordinary request flow collapsed into one
   scan.

## Tone
- Preset: polished
- Creative direction: a quiet, confident product film for a volunteer-run
  equipment library — the tone of a well-made internal tool finally getting
  the polish reel it deserves, no jokes, no hype language.
- Interpretation: 4 scenes, longer holds (4-6s), slow crossfades, one idea
  per scene, restrained typography (mixed case, generous spacing), no
  bullet lists on screen. Confidence comes from what's *not* said.

## Format: landscape — 1920x1080
## Duration: 20s

## Visual identity (from the project)
- Background: `--paper` `#edeff2` (light mode; app supports light/dark via
  `light-dark()` but the film stays in light mode for clarity and warmth)
- Accent: `--accent` `#2e4ea8` (classic skin ink-blue); Scene 3 also uses
  the `riso` skin's accent `#c4005e` and chrome `#e00069` for the toggle
- Text: `--ink` `#16202e`
- Status colors (for the hook's badge morph): `--free` `#15704b` (green,
  glyph `●`) → `--out` `#a9383a` (red, glyph `▪`)
- Display font: IBM Plex Sans (classic skin); VG5000 for the `riso` skin
  half of Scene 3
- Body/label font: IBM Plex Mono
- Strongest visual element: the `StateBadge` system — status is never
  color alone, it's color + shape + word, which reads as considered
  design rather than a default Bootstrap pill; a close second is the
  `classic` ↔ `riso` skin swap, because it's a full re-theme with zero
  layout change.

## Share copy (draft)
Fabula: inquadri l'adesivo, scegli a chi e per quanto, ed è già prestato —
il catalogo di Material Matters che si aggiorna da solo.

## Audio direction
- Role: warm, restrained bed with minimal accents — nothing must compete
  with the on-screen state changes.
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (109.96
  BPM, steady and clean — the reference doc recommends vol-12 for
  `polished`/`cinematic`).
- Music treatment: starts at low volume (~0.22) under the hook, small swell
  into Scene 2's reveal, settles back down through Scene 3, gentle rise and
  fade-out under the outro logo. No hard stops.
- Music cue guidance: preset read from
  `happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.md`.
  Strong cues in the 0-25s window worth targeting: 8.74s, 13.11s, 17.47s /
  18.56s. Plan: the QR "Approved · Picked up" stamp (Scene 2) lands near
  8.74s; the second skin-flip beat (Scene 3) lands near 13.11s; the outro
  logo settle (Scene 4) lands near 17.47s. Treat all three as soft targets
  within ±0.15s, not hard locks — readability wins if they conflict.
- Audio-reactive treatment: subtle; let the paper background's warmth and
  the accent glow on the badge/logo breathe slightly with RMS. No
  waveform or equalizer visuals, ever.
- SFX posture: minimal but present — 3 cues total, one per key moment,
  nothing on the hook itself.
- Audio-coupled moments: the badge morph (hook) plays silent — let the
  music carry it; the QR lock-on and the "Approved · Picked up" stamp get
  one paired cue each; the skin toggle gets a single switch sound; the
  outro logo gets one soft bell.
- Restraint rule: never more than one SFX per scene, never a sound that
  suggests urgency or a sale — this is a calm tool, not a launch countdown.

## Storyboard

### Scene 1 — The catalogue, live — 4.4s
Full-bleed catalogue grid on `--paper`, three cards visible (generic
tool-library items — a projector, a cordless drill, a folding table —
each with a `StateBadge`). The center card's badge is mid-morph: solid
green `● Libero` dissolves into solid red `▪ In uso` over ~0.6s, settling
at 1.2s and holding to the end of the scene. No caption text — the state
change is the entire hook. Camera holds static; only the badge moves.
Sequential/interaction: none — a single deliberate state transition, not a
list reveal.
Audio intent: quiet curiosity — let the visual question ("wait, did that
just change?") land before any music swell.
Audio-coupled idea: none on the morph itself; the music bed simply starts
under the scene at low volume.
Music: bed starts at ~0.22 volume, no accent yet.
Transition mood: soft crossfade → Scene 2.

### Scene 2 — Scan the tag — 4.5s
Cut to a phone camera view framing a small square QR sticker on a
physical object (a drill case). A thin scan-line sweeps and locks at
~1.5s. Hard cut to a request-detail card that stamps itself "Approved ·
Picked up" in ink-blue, settling by ~2.4s into the scene and holding.
One line of caption fades in beneath the stamp at 2.8s: "Inquadra
l'adesivo." (settled ~1.2s, readable).
Sequential/interaction: yes — simulated scan-and-lock, then the stamp
appearing as a single decisive arrival, not a list.
Audio intent: a small, satisfying click of certainty — the "oh, it's
actually that simple" moment.
Audio-coupled idea: `interface/select_008` or `ui/mouseclick1` at the
scan-lock; `impact/impactSoft_medium_00x` at the stamp landing, targeting
~8.74s absolute (the scene's own local ~1.9s), matched to the bundled
strong cue.
Music: gentle swell into the stamp, then settles.
Transition mood: clean crossfade → Scene 3.

### Scene 3 — Two looks, one toggle — 4.4s
Split treatment: the same request card from Scene 2 sits center-frame.
At 0.3s it's rendered in `classic` (ink-blue, quiet sans, thin rules). A
single simulated click on a small skin-switch control flips the entire
card — colors, rule weight, type — into `riso` (magenta chrome `#e00069`,
2px rules, VG5000/mono) by ~2.0s, holding to the end. No caption needed;
the re-skin communicates itself.
Sequential/interaction: yes — one simulated click triggers the full
re-theme; not staggered, a single hard flip.
Audio intent: a light, toy-like satisfaction — flipping a switch, not
closing a deal.
Audio-coupled idea: `ui/switch_00x` or `interface/switch_001` exactly at
the flip, targeting the ~13.11s strong cue.
Music: steady, no extra swell — let the visual carry the moment.
Transition mood: soft crossfade → Scene 4.

### Scene 4 — Outro — 6.7s
The card dissolves into empty `--paper`. The Fabula wordmark (built from
the app's own blocky icon geometry, per `components/logo.tsx`) settles in
at full scale in `--brand` ink, arriving softly at ~1.0s into the scene
(targeting the ~17.47s absolute strong cue) and holding. One line fades in
beneath at 2.0s, settled and held to the end: "Il prestito degli oggetti
di Material Matters." Music fades out under the final hold; no hard cut to
black.
Sequential/interaction: none — a single settle-and-hold, per the polished
outro style (name, tagline, silence).
Audio intent: quiet close, not a fanfare.
Audio-coupled idea: one soft `interface/bong_001` (or `impactBell_heavy_000`
at reduced volume) exactly as the wordmark settles.
Music: swell fades to silence across the final ~2s.
Transition mood: slow fade to hold (end of video).

**Music mood for this video:** polished / steady, corporate-adjacent but
warm — vol-12, low-to-moderate volume throughout, never above 0.35.
**Audio summary:** One restrained music bed under three well-placed SFX
accents (scan/stamp, skin-switch, logo bell), each nudged toward a strong
cue from the bundled beat grid; nothing plays on the hook itself so the
live badge-morph reads as the opening statement.
