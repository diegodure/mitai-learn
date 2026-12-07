#!/usr/bin/env python3
"""Genera los audios de Mita'i Learn con edge-tts (voces neurales, gratis).

Lee src/data/audio.json y escribe:
  - public/audio/<voz>/<id>.mp3
  - src/data/audio-meta.json (ids disponibles por voz)

Uso:
  .venv/bin/python scripts/generate_audio.py            # todas las voces
  .venv/bin/python scripts/generate_audio.py --voice tania
  .venv/bin/python scripts/generate_audio.py --force    # re-sintetiza todo
"""

import argparse
import asyncio
import json
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "src" / "data" / "audio.json"
META = ROOT / "src" / "data" / "audio-meta.json"
PUBLIC = ROOT / "public" / "audio"
CONCURRENCY = 4
RETRIES = 2


async def synth(text: str, voice: str, rate: str, pitch: str, path: Path) -> bool:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".part")
    for attempt in range(1, RETRIES + 1):
        try:
            communicate = edge_tts.Communicate(
                text, voice, rate=rate, pitch=pitch
            )
            with open(tmp, "wb") as handle:
                async for chunk in communicate.stream():
                    if chunk["type"] == "audio":
                        handle.write(chunk["data"])
            if tmp.stat().st_size < 100:
                raise RuntimeError("audio vacío")
            tmp.replace(path)
            return True
        except Exception as error:
            print(f"    intento {attempt} falló: {error}")
            if tmp.exists():
                tmp.unlink()
            await asyncio.sleep(1)
    return False


async def run_voice(
    key: str, voice: str, rate: str, pitch: str, lines: dict, force: bool
) -> list[str]:
    semaphore = asyncio.Semaphore(CONCURRENCY)
    done: list[str] = []

    async def one(line_id: str, text: str) -> None:
        path = PUBLIC / key / f"{line_id}.mp3"
        if path.exists() and not force:
            done.append(line_id)
            return
        async with semaphore:
            ok = await synth(text, voice, rate, pitch, path)
        if ok:
            done.append(line_id)
            print(f"  ✓ {line_id}")
        else:
            print(f"  ✗ {line_id}")

    await asyncio.gather(*(one(i, t) for i, t in lines.items()))
    return sorted(done)


async def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--voice", choices=["all", "tania", "mario"], default="all")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    data = json.loads(SOURCE.read_text(encoding="utf-8"))
    voices = data["voices"]
    rate = data.get("rate", "+0%")
    pitch = data.get("pitch", "+0Hz")
    lines = data["lines"]

    selected = voices.keys() if args.voice == "all" else [args.voice]
    meta = {"voices": {}}
    if META.exists():
        try:
            meta = json.loads(META.read_text(encoding="utf-8"))
            meta.setdefault("voices", {})
        except json.JSONDecodeError:
            meta = {"voices": {}}

    for key in selected:
        if key not in voices:
            continue
        print(f"\nVoz {key} ({voices[key]}) — {len(lines)} líneas")
        meta["voices"][key] = await run_voice(
            key, voices[key], rate, pitch, lines, args.force
        )

    META.write_text(
        json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    total = sum(len(v) for v in meta["voices"].values())
    print(f"\nListo: {total} audios en {PUBLIC.relative_to(ROOT)}")


if __name__ == "__main__":
    asyncio.run(main())
