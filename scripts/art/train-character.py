#!/usr/bin/env python3
"""LoRA dreambooth fine-tune of SD1.5 on the locked "Malay Kucing" character.

Selection of training images is deterministic (first 3 candidates by filename,
no human review) per prd.json US-006 notes. See scripts/art/README.md for setup.
"""
import os
import shutil
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
CANDIDATES_DIR = REPO_ROOT / "art-src" / "character-candidates"
CHECKPOINT_DIR = REPO_ROOT / "art-src" / "malaykucing-lora"
TRAINING_SET_DIR = REPO_ROOT / "art-src" / "malaykucing-training-set"
MODEL_ID = "stable-diffusion-v1-5/stable-diffusion-v1-5"
INSTANCE_TOKEN = "sks_malaykucing"
INSTANCE_PROMPT = f"a photo of {INSTANCE_TOKEN}, a cat-man storybook character"
TRAIN_COUNT = 3


def diffusers_repo() -> Path:
    repo = os.environ.get("DIFFUSERS_REPO")
    if not repo:
        raise SystemExit(
            "DIFFUSERS_REPO env var not set. Clone huggingface/diffusers and "
            "export DIFFUSERS_REPO=<path>. See scripts/art/README.md."
        )
    return Path(repo)


def select_training_images() -> list[Path]:
    candidates = sorted(CANDIDATES_DIR.glob("candidate-*.png"))
    if len(candidates) < TRAIN_COUNT:
        raise SystemExit(
            f"Expected at least {TRAIN_COUNT} candidates in {CANDIDATES_DIR}, "
            f"found {len(candidates)}. Run design-character.mjs first."
        )
    return candidates[:TRAIN_COUNT]


def stage_training_set(images: list[Path]) -> None:
    if TRAINING_SET_DIR.exists():
        shutil.rmtree(TRAINING_SET_DIR)
    TRAINING_SET_DIR.mkdir(parents=True)
    for image in images:
        shutil.copy(image, TRAINING_SET_DIR / image.name)


def run_dreambooth(python_bin: str) -> None:
    CHECKPOINT_DIR.mkdir(parents=True, exist_ok=True)
    script = diffusers_repo() / "examples" / "dreambooth" / "train_dreambooth_lora.py"
    subprocess.run(
        [
            python_bin,
            "-m",
            "accelerate.commands.launch",
            str(script),
            "--pretrained_model_name_or_path",
            MODEL_ID,
            "--instance_data_dir",
            str(TRAINING_SET_DIR),
            "--instance_prompt",
            INSTANCE_PROMPT,
            "--output_dir",
            str(CHECKPOINT_DIR),
            "--resolution",
            "512",
            "--train_batch_size",
            "1",
            "--learning_rate",
            "1e-4",
            "--max_train_steps",
            "500",
            "--rank",
            "16",
            "--checkpointing_steps",
            "500",
            "--seed",
            "0",
            "--mixed_precision",
            "fp16",
            "--gradient_checkpointing",
        ],
        check=True,
    )


def main() -> None:
    python_bin = os.environ.get("PYTHON_BIN", sys.executable)
    images = select_training_images()
    stage_training_set(images)
    run_dreambooth(python_bin)


if __name__ == "__main__":
    main()
