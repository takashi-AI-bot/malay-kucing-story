#!/usr/bin/env node
// Generates the 8-image candidate batch used to lock the "Malay Kucing" character
// design before any dreambooth fine-tune runs. See scripts/art/README.md for setup.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..", "..");
const fluxRepo = process.env.FLUX_REPO;
const pythonBin = process.env.PYTHON_BIN ?? "python3";
const outDir = path.join(repoRoot, "art-src", "character-candidates");
const candidateCount = 8;

const CHARACTER_PROMPT =
  "sks_malaykucing, a Malaysian man transformed into a half-cat cat-man, " +
  "athletic build, disciplined posture, short dark hair, feline ears and a striped " +
  "tail, warm amber eyes, wearing a badminton polo, storybook illustration, " +
  "flat gouache picture-book style, warm parchment palette, clean line art, " +
  "consistent character design sheet, front-facing, neutral background";

function assertFluxRepo() {
  if (!fluxRepo) {
    throw new Error(
      "FLUX_REPO env var not set. Clone ml-explore/mlx-examples and export FLUX_REPO=<path>. See scripts/art/README.md.",
    );
  }
}

function generateCandidate(index) {
  const seed = index; // fixed seeds 1..8 make the batch reproducible
  const outputPath = path.join(
    outDir,
    `candidate-${String(index).padStart(2, "0")}.png`,
  );
  execFileSync(
    pythonBin,
    [
      path.join(fluxRepo, "flux", "txt2image.py"),
      "--model",
      "schnell",
      "--prompt",
      CHARACTER_PROMPT,
      "--n-images",
      "1",
      "--image-size",
      "512x512",
      "--seed",
      String(seed),
      "--quantize",
      "--output",
      outputPath,
    ],
    { stdio: "inherit" },
  );
}

function main() {
  assertFluxRepo();
  mkdirSync(outDir, { recursive: true });
  for (let index = 1; index <= candidateCount; index += 1) {
    generateCandidate(index);
  }
}

main();
