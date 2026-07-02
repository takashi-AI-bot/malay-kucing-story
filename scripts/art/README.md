# Local character-consistent art pipeline

Offline, unattended, no API key. Runs SD1.5 + LoRA dreambooth via
[huggingface/diffusers](https://github.com/huggingface/diffusers) on PyTorch (MPS on
Apple Silicon, CUDA/CPU elsewhere). Nothing here is a runtime dependency of the site —
`public/story-art/*.png` is optional input consumed by the renderer, not generated at
build time.

Swapped from an earlier FLUX (mlx-examples) design: FLUX's weight set is ~34GB.
SD1.5 is ~4GB and dreambooth LoRA is a stock diffusers example script.

## One-time setup

```bash
python3 -m venv ~/.venvs/malaykucing-art
source ~/.venvs/malaykucing-art/bin/activate
pip install diffusers transformers accelerate torch torchvision peft safetensors pillow

git clone https://github.com/huggingface/diffusers ~/diffusers
export DIFFUSERS_REPO=~/diffusers
pip install -e ~/diffusers   # examples/ requires a source install, not the pip release
```

First run of `design-character.mjs` or `generate-scene.mjs` downloads
`stable-diffusion-v1-5/stable-diffusion-v1-5` (~4GB) from Hugging Face and caches it
under `~/.cache/huggingface`.

## Pipeline order

```bash
node scripts/art/design-character.mjs        # -> art-src/character-candidates/candidate-0N.png (x8)
python3 scripts/art/train-character.py       # -> art-src/malaykucing-lora/ (LoRA checkpoint)
node scripts/art/generate-scene.mjs <slug> "<scene prompt>"   # -> public/story-art/<slug>.png
```

`design-character.mjs` uses fixed seeds so the 8-candidate batch is reproducible.
`train-character.py` always trains on the first 3 candidates sorted by filename —
selection is deterministic, not human-curated (see prd.json US-006 notes). LoRA
dreambooth (500 steps, rank 16) takes roughly 10-20 minutes on a 16GB M2.
