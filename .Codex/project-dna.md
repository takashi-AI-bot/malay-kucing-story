# Project DNA

## Intent

Build a public interactive storybook site for Malay Kucing that can wow a conservative business-minded reviewer while still working as a standalone public mini-product.

## Stack

- Vite
- Vanilla HTML/CSS/JS
- Optional pre-generated Kokoro narration assets later

## Hard Constraints

- Story must be understandable without external explanation.
- End-to-end read should fit in under 5 minutes.
- Desktop-first presentation, mobile-supported fallback.
- Motion must enhance the narrative, not behave like a game.
- Audio must be optional.

## Success Definition

- The first 30 seconds feel premium and intentional.
- A first-time visitor can complete and understand the story without help.
- The site builds cleanly with `npm run build`.

## UI Dials

- Design variance: 6/10
- Motion intensity: 7/10
- Visual density: 3/10
- Tone: mythic, premium, witty, with slightly more comedy than a light-touch treatment

## Harness Metadata

- Runtime hooks live in `.claude/settings.json` and `.claude/hooks/`
- Quality gate: `npm run build`
- Handoff file: `HANDOFF.md`
- Harness version: 0.1.0
- Hook checksums:
  - `.claude/settings.json` — `c181ada92b8a54cd6912b16efa6b9053738c6952301b705258761d12073ad82a`
  - `.claude/hooks/protect.py` — `85850c13222a44ad8634cceb1de68833b369960d8dc183469a1e16bde58efdc9`
  - `.claude/hooks/gate.py` — `6b443a05a8703b47d40706bf05146cb68f30d1b9a76939d1020b0024334d5ae8`
  - `.claude/hooks/handoff.py` — `d36ad7818cf62a8bd32eb66a9f5a8082e684573813580eab48d0933b685606b8`
  - `.claude/hooks/load_handoff.py` — `295bb193992950a1939af9b0a0e8ed6d32f56a546415ec487054dc31830d1193`
