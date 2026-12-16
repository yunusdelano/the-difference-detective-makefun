# 🔍 The Difference Detective

A spot-the-difference adventure with **20 procedurally generated scenes**, **220 differences** and **6 game modes** — built as a fully static, self-contained web game. No backend, no external assets, no build step: every scene, object and sound is generated in code (SVG artwork + WebAudio synth).

![Gameplay](screenshots/gameplay-desktop.svg)

## Run it (one command)

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly in a browser also works.

## What's inside

- **20 themed scenes** — Sunny Garden, Little Harbor, Cosmic Picnic, Candy Town, Twilight Forest, Desert Oasis, Snowy Village, Pirate Cove, Royal Castle, Wizard Workshop, Farm Morning, Beach Party, Autumn Park, Candy Kingdom, Deep Sea, Mountain Camp, Balloon Festival, Haunted Hollow, Rainbow Valley and Golden Finale.
- **220 differences** across the campaign (8–14 per scene), generated from a rich procedural object system: 30 hand-drawn-in-code SVG objects per panel, 36 object types, per-type colour palettes, and 6 mutation kinds — vanish, recolour, resize, party-hat toggle, flip, and pattern change. Seeds make every run fresh while keeping puzzles valid: differences are never hidden behind other objects and non-difference objects are pixel-identical.
- **6 modes**
  - 🗺️ **Classic** — all 20 scenes, one campaign.
  - 🕵️ **Detective** — 3 lives, 1 hint, tighter clock, 1.5× score.
  - 🧘 **Zen** — no countdown, no penalties, unlimited hints.
  - ⚡ **Blitz** — half the time, double score.
  - 📅 **Daily** — 5 scenes seeded by today's date, same for everyone.
  - 🏃 **Marathon** — endless generated scenes, 5 lives total, difficulty ramps.
- **Compare tools** — magnifier loupe that follows your cursor, hold-to-blink compare, and a reveal-wipe slider that sweeps the original over the changed picture.
- **Scoring depth** — combo multiplier for chained finds, wrong-click and hint penalties, time/clean/hint-free bonuses, 1–3 star rating per scene.
- **Casebook** — every find is filed with what changed and where ("the boat flipped direction — Little Harbor · Classic").
- **Scene map gallery** — jump to any of the 20 scenes, see your stars (★ /60).
- **Achievements** — 7 unlockables from First Clue to Star Collector.
- **Saved progress** — stars, best score, casebook and achievements persist in `localStorage`.
- **Polish** — animated bobbing sky objects, found markers with numbered badges, floating score popups, confetti, synthesised sound effects with mute, pause, restart, responsive mobile/desktop layout, and full keyboard play (Tab between objects, Enter to check, `H` hint, `R` restart, `P` pause, `M` magnifier).

![Scene variety](screenshots/scenes-montage.svg)

## How to play

Click or tap a difference in **either** picture. Chain correct finds to build your combo. Wrong clicks and hints cost points (except in Zen). Finish fast, clean and hint-free for bonus points and three stars.

## Tests

```bash
node test.mjs
```

The suite runs 7,300+ checks: exactly 20 scenes / 220 differences / 6 modes, deterministic generation per seed, every difference really changes exactly one property, non-difference objects are identical, objects stay in bounds, centre-clicks find every difference, daily queue determinism, and scoring/star/mode sanity.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page shell: HUD, mode bar, boards, gallery, casebook, achievements |
| `styles.css` | All styling and animation |
| `game-core.js` | Pure logic: seeded generator, 20 scene themes, 6 modes, scoring (browser + Node) |
| `app.js` | SVG object artwork, rendering, compare tools, sound, persistence |
| `test.mjs` | Node test suite for the generator and scoring |
| `tools/make-screenshot.mjs` | Regenerates the README screenshots from the real generator |
| `screenshots/` | Screenshot gallery |

## Screenshot gallery

| Gameplay | Scene variety |
| --- | --- |
| ![Gameplay](screenshots/gameplay-desktop.svg) | ![Scenes](screenshots/scenes-montage.svg) |
