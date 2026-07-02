#!/usr/bin/env python3
"""Shared SD1.5 (+ optional LoRA) inference helper.

Used by both design-character.mjs (candidate batch, no LoRA) and
generate-scene.mjs (scene art, with the fine-tuned LoRA). See
scripts/art/README.md for setup.
"""
import argparse
from pathlib import Path

import torch
from diffusers import StableDiffusionPipeline

MODEL_ID = "stable-diffusion-v1-5/stable-diffusion-v1-5"


def parse_args():
    parser = argparse.ArgumentParser()
    parser.add_argument("--prompt", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--seed", type=int, default=0)
    parser.add_argument("--steps", type=int, default=25)
    parser.add_argument("--guidance", type=float, default=7.5)
    parser.add_argument("--width", type=int, default=512)
    parser.add_argument("--height", type=int, default=512)
    parser.add_argument("--lora-dir", default=None)
    return parser.parse_args()


def pick_device():
    if torch.backends.mps.is_available():
        return "mps"
    if torch.cuda.is_available():
        return "cuda"
    return "cpu"


def main():
    args = parse_args()
    device = pick_device()
    pipe = StableDiffusionPipeline.from_pretrained(
        MODEL_ID, safety_checker=None, requires_safety_checker=False
    ).to(device)

    if args.lora_dir:
        pipe.load_lora_weights(args.lora_dir)

    pipe.enable_attention_slicing()
    pipe.enable_vae_slicing()

    generator = torch.Generator(device=device).manual_seed(args.seed)
    image = pipe(
        args.prompt,
        num_inference_steps=args.steps,
        guidance_scale=args.guidance,
        width=args.width,
        height=args.height,
        generator=generator,
    ).images[0]

    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    image.save(output_path)


if __name__ == "__main__":
    main()
