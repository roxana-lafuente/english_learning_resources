#!/usr/bin/env python3
"""
Split a single long recording into individual files named per to_record.csv.

Usage:
    python3 split_recordings.py raw_a1.mp3

The script detects silences to find segment boundaries, then renames each
chunk to the `suggested_filename` column from to_record.csv (in order).
Output files are written to a `split/` directory next to this script.

Tweak SILENCE_THRESH and SILENCE_DURATION if detection is off:
- SILENCE_THRESH: dB level considered silence (e.g. -35 is lenient, -50 is strict)
- SILENCE_DURATION: minimum silence length in seconds to count as a boundary
"""

import csv
import re
import subprocess
import sys
from pathlib import Path

SILENCE_THRESH = "-35dB"  # lower (more negative) = stricter
SILENCE_DURATION = 0.8  # seconds — pause between recordings
CSV_PATH = Path(__file__).parent / "to_record.csv"
OUT_DIR = Path(__file__).parent / "split"


def detect_segments(audio_path: Path) -> list[tuple[float, float]]:
    """Return list of (start, end) in seconds for each non-silent segment."""
    result = subprocess.run(
        [
            "ffmpeg",
            "-i",
            str(audio_path),
            "-af",
            f"silencedetect=noise={SILENCE_THRESH}:d={SILENCE_DURATION}",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
    )
    output = result.stderr

    silence_starts = [float(m) for m in re.findall(r"silence_start: ([0-9.]+)", output)]
    silence_ends = [float(m) for m in re.findall(r"silence_end: ([0-9.]+)", output)]

    # Get total duration
    dur_match = re.search(r"Duration: (\d+):(\d+):([0-9.]+)", output)
    if not dur_match:
        raise RuntimeError("Could not read audio duration from ffmpeg output.")
    h, m, s = dur_match.groups()
    total = int(h) * 3600 + int(m) * 60 + float(s)

    # Build segments from silence boundaries
    segments: list[tuple[float, float]] = []
    seg_start = 0.0

    for s_start, s_end in zip(silence_starts, silence_ends):
        if s_start > seg_start + 0.05:  # ignore tiny segments
            segments.append((seg_start, s_start))
        seg_start = s_end

    # Last segment
    if total - seg_start > 0.05:
        segments.append((seg_start, total))

    return segments


def extract_segment(audio_path: Path, start: float, end: float, out_path: Path) -> None:
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(audio_path),
            "-ss",
            str(start),
            "-to",
            str(end),
            "-c",
            "copy",
            str(out_path),
        ],
        capture_output=True,
        check=True,
    )


def main() -> None:
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("audio_file")
    parser.add_argument(
        "--offset",
        type=int,
        default=0,
        help="Skip the first N rows in the CSV (for batch recordings)",
    )
    args = parser.parse_args()

    audio_path = Path(args.audio_file)
    if not audio_path.exists():
        print(f"File not found: {audio_path}")
        sys.exit(1)

    with CSV_PATH.open() as f:
        all_rows = list(csv.DictReader(f))

    print(f"CSV has {len(all_rows)} entries total, starting from offset {args.offset}.")
    print(f"Detecting segments in {audio_path.name} ...")
    segments = detect_segments(audio_path)
    print(f"Detected {len(segments)} segments.")

    rows = all_rows[args.offset : args.offset + len(segments)]

    if len(segments) != len(rows):
        print(
            f"\nMISMATCH: {len(segments)} segments detected but {len(rows)} entries available in CSV from offset {args.offset}.\n"
            "Adjust SILENCE_THRESH or SILENCE_DURATION at the top of this script and retry.\n"
            "Segments found:"
        )
        for i, (s, e) in enumerate(segments):
            print(f"  {i + 1:03d}  {s:.2f}s – {e:.2f}s  ({e - s:.2f}s)")
        sys.exit(1)

    OUT_DIR.mkdir(exist_ok=True)
    print(f"\nWriting {len(segments)} files to {OUT_DIR}/\n")

    for i, ((start, end), row) in enumerate(zip(segments, rows), 1):
        out_path = OUT_DIR / row["suggested_filename"]
        extract_segment(audio_path, start, end, out_path)
        duration = end - start
        print(
            f'  {i:03d}  {row["suggested_filename"]:<55} ({duration:.2f}s)  "{row["text"]}"'
        )

    print(f"\nDone. {len(segments)} files in {OUT_DIR}/")


if __name__ == "__main__":
    main()
