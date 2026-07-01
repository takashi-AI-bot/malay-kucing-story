#!/usr/bin/env node
// Generates one story-page illustration from the fine-tuned Malay Kucing LoRA.
// Usage: node scripts/art/generate-scene.mjs <slug> "<scene prompt>"
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..", "..");
const pythonBin = process.env.PYTHON_BIN ?? "python3";
const loraDir = path.join(repoRoot, "art-src", "malaykucing-lora");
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
  if (!existsSync(loraDir)) {
    throw new Error(
      `No fine-tuned LoRA found at ${loraDir}. Run train-character.py first.`,
    );
  }
}

function generateScene(slug, prompt) {
  const fullPrompt = `${INSTANCE_TOKEN}, ${prompt}, flat gouache picture-book style, warm parchment palette, clean line art`;
  const outputPath = path.join(outDir, `${slug}.png`);
  execFileSync(
    pythonBin,
    [
      path.join(__dirname, "txt2img.py"),
      "--prompt",
      fullPrompt,
      "--lora-dir",
      loraDir,
      "--width",
      "768",
      "--height",
      "1024",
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
