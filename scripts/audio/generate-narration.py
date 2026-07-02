"""Generate Kokoro narration audio for every story page.

Run inside ~/.venvs/malaykucing-audio (pip install kokoro soundfile).
Reads scripts/audio/narration-text.json, writes public/audio/page-NN.m4a.
"""
import json
import subprocess
from pathlib import Path

import soundfile as sf
from kokoro import KPipeline

VOICE = "bm_george"  # British male, deep/measured narrator tone
ROOT = Path(__file__).resolve().parent.parent.parent
TEXT_PATH = ROOT / "scripts" / "audio" / "narration-text.json"
OUT_DIR = ROOT / "public" / "audio"

pages = json.loads(TEXT_PATH.read_text())
pipeline = KPipeline(lang_code="b")
OUT_DIR.mkdir(parents=True, exist_ok=True)

for page, text in sorted(pages.items(), key=lambda kv: int(kv[0])):
    wav_path = OUT_DIR / f"page-{int(page):02d}.wav"
    m4a_path = OUT_DIR / f"page-{int(page):02d}.m4a"

    chunks = [audio for _, _, audio in pipeline(text, voice=VOICE)]
    import numpy as np

    sf.write(wav_path, np.concatenate(chunks), 24000)

    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-i", str(wav_path),
            "-ac", "1", "-ar", "22050", "-c:a", "aac", "-b:a", "40k",
            str(m4a_path),
        ],
        check=True,
    )
    wav_path.unlink()
    print(f"page-{int(page):02d}.m4a done")
