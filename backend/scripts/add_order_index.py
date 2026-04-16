"""
One-time script: insert "order_index": N into every exercise dict in the seed
files, numbering exercises 1, 2, 3 … per lesson.

Run from the backend/ directory:
    python scripts/add_order_index.py

The script rewrites the files in-place. Each exercise dict opening brace gets
an order_index line inserted immediately after it.
"""

import re
from pathlib import Path

EXERCISE_FILES = [
    Path("scripts/exercises/a1.py"),
    Path("scripts/exercises/a2.py"),
    Path("scripts/exercises/b1.py"),
    Path("scripts/exercises/b2.py"),
    Path("scripts/exercises/c1.py"),
    Path("scripts/exercises/c2.py"),
]

# Matches a line that is exactly the opening brace of an exercise dict inside
# a lesson list (16 spaces of indentation).
LESSON_LIST_OPEN = re.compile(r"^( {8})\S.*\[$")  # 8-space indented lesson key: [
EXERCISE_OPEN = re.compile(r"^( {12})\{$")  # 12-space bare { = exercise dict


def stamp_file(path: Path) -> int:
    lines = path.read_text().splitlines(keepends=True)
    out: list[str] = []
    counter = 0
    in_lesson_list = False
    brace_depth = 0

    for line in lines:
        stripped = line.rstrip("\n")

        if LESSON_LIST_OPEN.match(stripped):
            in_lesson_list = True
            counter = 0
            brace_depth = 0
            out.append(line)
            continue

        if re.match(r"^ {8}\]", stripped) and in_lesson_list:
            in_lesson_list = False
            out.append(line)
            continue

        if in_lesson_list:
            m = EXERCISE_OPEN.match(stripped)
            if m and brace_depth == 0:
                counter += 1
                indent = m.group(1)
                out.append(line)
                out.append(f'{indent}    "order_index": {counter},\n')
                brace_depth += 1
                continue

            brace_depth += stripped.count("{") - stripped.count("}")

        out.append(line)

    path.write_text("".join(out))
    return counter  # not meaningful overall but useful for debugging


if __name__ == "__main__":
    import os

    os.chdir(Path(__file__).parent.parent)  # ensure we're in backend/

    for f in EXERCISE_FILES:
        if not f.exists():
            print(f"  skip (not found): {f}")
            continue
        stamp_file(f)
        print(f"  stamped: {f}")
    print("Done.")
