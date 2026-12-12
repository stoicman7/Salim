#!/usr/bin/env python3
"""Expand the verified compressed web app into the Android APK's local assets."""
from __future__ import annotations

import base64
import hashlib
import zlib
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
PARTS = [ROOT / f"app.part{i}" for i in range(1, 7)]
EXPECTED_LENGTH = 17412
EXPECTED_FNV1A = 0x55591679


def fnv1a(text: str) -> int:
    value = 0x811C9DC5
    for byte in text.encode("utf-8"):
        value ^= byte
        value = (value * 0x01000193) & 0xFFFFFFFF
    return value


def main() -> None:
    missing = [str(p.relative_to(ROOT)) for p in PARTS if not p.is_file()]
    if missing:
        raise SystemExit("Missing application bundle parts: " + ", ".join(missing))

    encoded = "".join(p.read_text(encoding="utf-8").strip() for p in PARTS)
    if len(encoded) != EXPECTED_LENGTH:
        raise SystemExit(f"Bundle length mismatch: expected {EXPECTED_LENGTH}, got {len(encoded)}")

    compressed = base64.b64decode(encoded, validate=True)
    source = zlib.decompress(compressed).decode("utf-8")
    if fnv1a(encoded) != EXPECTED_FNV1A:
        raise SystemExit("The decoded application bundle failed its integrity check.")

    destination = ROOT / "app" / "src" / "main" / "assets" / "www"
    destination.mkdir(parents=True, exist_ok=True)

    for name in ("index.html", "styles.css", "manifest.json", "sw.js"):
        shutil.copy2(ROOT / name, destination / name)
    icon_destination = destination / "icons"
    icon_destination.mkdir(exist_ok=True)
    shutil.copy2(ROOT / "icons" / "icon.svg", icon_destination / "icon.svg")
    (destination / "app.js").write_text(source, encoding="utf-8")

    print(f"Prepared Android assets: {len(source):,} characters; FNV-1a {fnv1a(source):08x}")


if __name__ == "__main__":
    main()
