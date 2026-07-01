#!/usr/bin/env node
// Generates one story-page illustration from the fine-tuned Malay Kucing adapter.
// Usage: node scripts/art/generate-scene.mjs <slug> "<scene prompt>"
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..", "..");
const fluxRepo = process.env.FLUX_REPO;
const pythonBin = process.env.PYTHON_BIN ?? "python3";
const adapterDir = path.join(repoRoot, "art-src", "malaykucing-lora");
const outDir = path.join(repoRoot, "public", "story-art");
const INSTANCE_TOKEN = "sks_malaykucing";

function parseArgs() {
  const [slug, prompt] = process.argv.slice(2);
  if (!slug || !prompt) {
    throw new Error(
      'Usage: node scripts/art/generate-scene.mjs <slug> "<scene prompt>"',
    );
  }
  return { slug, prompt };
}

function assertSetup() {
  if (!fluxRepo) {
    throw new Error(
      "FLUX_REPO env var not set. Clone ml-explore/mlx-examples and export FLUX_REPO=<path>. See scripts/art/README.md.",
    );
  }
  if (!existsSync(adapterDir)) {
    throw new Error(
      `No fine-tuned adapter found at ${adapterDir}. Run train-character.py first.`,
    );
  }
}

function generateScene(slug, prompt) {
  const fullPrompt = `${INSTANCE_TOKEN}, ${prompt}, flat gouache picture-book style, warm parchment palette, clean line art`;
  const outputPath = path.join(outDir, `${slug}.png`);
  execFileSync(
    pythonBin,
    [
      path.join(fluxRepo, "flux", "txt2image.py"),
      "--model",
      "schnell",
      "--adapter",
      adapterDir,
      "--prompt",
      fullPrompt,
      "--n-images",
      "1",
      "--image-size",
      "768x1024",
      "--quantize",
      "--output",
      outputPath,
    ],
    { stdio: "inherit" },
  );
}

function main() {
  assertSetup();
  mkdirSync(outDir, { recursive: true });
  const { slug, prompt } = parseArgs();
  generateScene(slug, prompt);
}

main();
