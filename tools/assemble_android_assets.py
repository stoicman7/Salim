#!/usr/bin/env python3
"""Expand the verified compressed web app into the Android APK's local assets."""
from __future__ import annotations

import base64
import hashlib
import re
import zlib
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
PARTS = [ROOT / f"app.part{i}" for i in range(1, 7)]
EXPECTED_LENGTH = 21924
EXPECTED_FNV1A = 0x46fd232d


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
        raise SystemExit("The encoded application bundle failed its integrity check.")

    # Android 8.1 devices may ship older System WebView engines. Remove the
    # ES2020 optional/nullish operators while preserving the original logic.
    compatibility_replacements = {
        'String(value ?? "")': 'String(value == null ? "" : value)',
        'getSubject(s.subjectId)?.short': '(getSubject(s.subjectId) ? getSubject(s.subjectId).short : "")',
        'task?.dueDate': '(task && task.dueDate)',
        'task?.id': '(task && task.id)',
        'task?.title': '(task && task.title)',
        'task?.subjectId': '(task && task.subjectId)',
        'task?.chapter': '(task && task.chapter)',
        'task?.kind': '(task && task.kind)',
        'task?.priority': '(task && task.priority)',
        'task?.estimate': '(task && task.estimate)',
        'event.target.files?.[0]': '(event.target.files && event.target.files[0])',
        'W[k]?.[["en","fr","ar"].indexOf(L)]': '(W[k] ? W[k][["en","fr","ar"].indexOf(L)] : undefined)',
        'String(x??"")': 'String(x == null ? "" : x)',
        'old.timer?.status': '(old.timer && old.timer.status)',
        'old.timer?.started': '(old.timer && old.timer.started)',
        'old.timer?.elapsed': '(old.timer && old.timer.elapsed)',
        'x.doneAt?.slice(0,10)': '(x.doneAt ? x.doneAt.slice(0,10) : undefined)',
        'tr(x.subject)?.slice(0,2)': '(tr(x.subject) ? tr(x.subject).slice(0,2) : "")',
        'x?.id': '(x && x.id)',
        'x?.title': '(x && x.title)',
        'x?.subject': '(x && x.subject)',
        'x?.chapter': '(x && x.chapter)',
        'x?.kind': '(x && x.kind)',
        'x?.priority': '(x && x.priority)',
        'x?.date': '(x && x.date)',
        'x?.estimate': '(x && x.estimate)',
        'task?.subject': '(task && task.subject)',
        'e.target.files?.[0]': '(e.target.files && e.target.files[0])',
    }
    for old, new in compatibility_replacements.items():
        source = source.replace(old, new)

    remaining = [line.strip() for line in source.splitlines() if "?." in line or "??" in line]
    if remaining:
        raise SystemExit("Unsupported optional/nullish JavaScript operators remain: " + " | ".join(remaining))

    # Provide stable translations for the outer Android app shell as well.
    shell_translations = """Object.assign(W, {
      workspace: ["WORKSPACE", "ESPACE DE TRAVAIL", "مساحة العمل"],
      today: ["Today", "Aujourd'hui", "اليوم"],
      planner: ["Planner", "Planning", "المخطط"],
      focus: ["Focus timer", "Minuteur de concentration", "مؤقت التركيز"],
      progress: ["Progress", "Progression", "التقدم"],
      subjects: ["Subjects & notes", "Matières & notes", "المواد والملاحظات"],
      bacCountdown: ["BAC COUNTDOWN", "COMPTE À REBOURS BAC", "العد التنازلي للبكالوريا"],
      daysRemaining: ["days remaining", "jours restants", "أيام متبقية"],
      setExamDate: ["Set exam date ↗", "Définir la date du bac ↗", "حدد تاريخ البكالوريا ↗"],
      settings: ["Settings", "Paramètres", "الإعدادات"],
      student: ["Student", "Élève", "التلميذ"],
      genieCivil: ["Civil Engineering", "Génie Civil", "هندسة مدنية"],
      footerTag: ["Built for consistency, not cramming.", "La régularité plutôt que le bachotage.", "الاستمرارية أهم من الحشو قبل الامتحان."]
    });
    """
    if "const tr=k=>" in source:
        source = source.replace("const tr=k=>", shell_translations + "\nconst tr=k=>", 1)
    else:
        raise SystemExit("Could not locate the application's translation function.")

    # Report the source's UI contract so the Android shell can be kept in sync.
    actions = sorted(set(re.findall("data-act=\"([^\"]+)\"", source)))
    views = sorted(set(re.findall("data-view=\"([^\"]+)\"", source)))
    print("Bundle action identifiers: " + ", ".join(actions))
    print("Bundle view identifiers: " + ", ".join(views))
    for needle in ('addEventListener("click"', 'closest("[data-act]")', 'language-select', 'data-i18n'):
        at = source.find(needle)
        if at >= 0:
            print("Bundle contract " + needle + ": " + source[max(0, at - 120):at + 700].replace("\n", " "))

    destination = ROOT / "app" / "src" / "main" / "assets" / "www"
    destination.mkdir(parents=True, exist_ok=True)

    for name in ("index.html", "styles.css", "manifest.json", "sw.js", "curriculum.js", "curriculum.css", "appearance.js", "appearance.css"):
        shutil.copy2(ROOT / name, destination / name)
    icon_destination = destination / "icons"
    icon_destination.mkdir(exist_ok=True)
    shutil.copy2(ROOT / "icons" / "icon.svg", icon_destination / "icon.svg")
    shutil.copy2(ROOT / "icons" / "icon.webp", icon_destination / "icon.webp")
    (destination / "app.js").write_text(source, encoding="utf-8")

    print(f"Prepared Android assets: {len(source):,} characters; FNV-1a {fnv1a(source):08x}")


if __name__ == "__main__":
    main()
