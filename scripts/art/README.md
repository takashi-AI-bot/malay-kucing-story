# Local character-consistent art pipeline

Offline, unattended, no API key. Runs against a local clone of
[mlx-examples](https://github.com/ml-explore/mlx-examples) (`flux` subfolder) on Apple
Silicon. Nothing here is a runtime dependency of the site — `public/story-art/*.png`
is optional input consumed by the renderer, not generated at build time.

## One-time setup

```bash
git clone https://github.com/ml-explore/mlx-examples ~/mlx-examples
cd ~/mlx-examples/flux && python3 -m venv .venv && source .venv/bin/activate
pip install -e .
export FLUX_REPO=~/mlx-examples
```

## Pipeline order

```bash
node scripts/art/design-character.mjs        # -> art-src/character-candidates/candidate-0N.png (x8)
python3 scripts/art/train-character.py       # -> art-src/malaykucing-lora/ (dreambooth checkpoint)
node scripts/art/generate-scene.mjs <slug> "<scene prompt>"   # -> public/story-art/<slug>.png
```

`design-character.mjs` uses fixed seeds so the 8-candidate batch is reproducible.
`train-character.py` always trains on the first 3 candidates sorted by filename —
selection is deterministic, not human-curated (see prd.json US-006 notes). The
fine-tune takes roughly 20-60 minutes on a 16GB M2; use `--quantize` (already passed
by the script) to fit memory.
