#!/usr/bin/env python3
"""Basic structural QC for a YOUNES STICKS episode folder.

Usage:
  python scripts/check_episode.py episodes/EP001-example

This checks the presence of core production documents. It does not judge
visual identity, audio quality, factual accuracy, or render correctness.
"""
from pathlib import Path
import sys

REQUIRED = [
    "EPISODE_BRIEF.md",
    "SCRIPT_AR.md",
    "STORYBOARD.md",
    "SHOT_LIST.csv",
    "PUBLISHING.md",
]

def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python scripts/check_episode.py <episode-folder>")
        return 2
    folder = Path(sys.argv[1]).expanduser().resolve()
    if not folder.is_dir():
        print(f"ERROR: episode folder not found: {folder}")
        return 2
    missing = [name for name in REQUIRED if not (folder / name).is_file()]
    if missing:
        print("QC STRUCTURE: FAIL")
        for name in missing:
            print(f"- Missing: {name}")
        return 1
    print("QC STRUCTURE: PASS")
    print("Reminder: complete human checks for character continuity, audio, timing,")
    print("captions, factual claims, licensing, and final export before publishing.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
