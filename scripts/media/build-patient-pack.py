"""Render and decode all narrated case reviews and safe excerpts in a manifest."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
import sys
import re

parser = argparse.ArgumentParser()
parser.add_argument("manifest", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()
renderer = Path(__file__).with_name("render-patient-batch.py")
manifest = json.loads(args.manifest.read_text(encoding="utf8"))
if not manifest:
    raise ValueError("Manifest is empty")
jobs = []
for case, record in manifest.items():
    panel = record.get("excerptPanel")
    if panel not in (1, 2, 3):
        raise ValueError(f"{case}: define one excerptPanel with no later findings")
    for lang in ("ru", "en", "kk"):
        if len(record.get(lang, [])) != 3:
            raise ValueError(f"{case}/{lang}: need three narrated panels")
        jobs.extend([(case, lang, None), (case, lang, panel)])
        if "intro" in record:
            if len(record["intro"].get(lang, []))!=2:
                raise ValueError(f"{case}/{lang}: expected a neutral intro heading and sentence")
            jobs.append((case, lang, "intro"))

def compile_review(job):
    case, lang, panel = job
    record = manifest[case]
    path = args.output / (record["media"] + ("-intro" if panel=="intro" else "-excerpt" if panel else "") + "-" + lang)
    command = [sys.executable, str(renderer), str(args.manifest), case, lang, str(args.output)]
    if panel == "intro":
        command.append("--intro")
    elif panel:
        command.extend(["--panel", str(panel)])
    subprocess.run(command, check=True)
    video = path.with_suffix(".mp4")
    vtt = path.with_suffix(".vtt").read_text(encoding="utf8")
    if not vtt.startswith("WEBVTT") or len(re.findall(r" --> ", vtt)) != (1 if panel else 3):
        raise ValueError(f"{path}: wrong subtitle count")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(video), "-f", "null", "-"], check=True)
    data = video.read_bytes()
    mdat, moov = data.find(b"mdat"), data.find(b"moov")
    if not 10000 <= len(data) < 450000 or not 0 <= moov < mdat:
        raise ValueError(f"{path}: broken fast-start or unexpected file size")
    return video

with ThreadPoolExecutor(max_workers=4) as pool:
    compiled = list(pool.map(compile_review, jobs))
print(f"Decoded and verified {len(compiled)} localized files with captions.")
