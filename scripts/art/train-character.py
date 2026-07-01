#!/usr/bin/env python3
"""Dreambooth fine-tune of FLUX-schnell on the locked "Malay Kucing" character.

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
INSTANCE_TOKEN = "sks_malaykucing"
CLASS_PROMPT = "a cat-man storybook character"
TRAIN_COUNT = 3


def flux_repo() -> Path:
    repo = os.environ.get("FLUX_REPO")
    if not repo:
        raise SystemExit(
            "FLUX_REPO env var not set. Clone ml-explore/mlx-examples and export "
            "FLUX_REPO=<path>. See scripts/art/README.md."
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
    subprocess.run(
        [
            python_bin,
            str(flux_repo() / "flux" / "dreambooth.py"),
            "--model",
            "schnell",
            "--images",
            str(TRAINING_SET_DIR),
            "--instance-token",
            INSTANCE_TOKEN,
            "--class-prompt",
            CLASS_PROMPT,
            "--output-dir",
            str(CHECKPOINT_DIR),
            "--quantize",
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
