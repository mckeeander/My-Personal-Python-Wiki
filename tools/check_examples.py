#!/usr/bin/env python3
"""Run every Python example in content/ and check its shown output is real.

Run it from anywhere:   python3 tools/check_examples.py
Check one file:         python3 tools/check_examples.py content/builtins/zip.md

How examples are written (see README.md):

    ```python
    print(len("hello"))
    ```

    ```output
    5
    ```

Each ```python block runs on its own, in a fresh Python process. If an
```output block follows it, what the code prints must match exactly. If the
code is meant to fail, the output block ends with the error line, e.g.
`KeyError: 'b'`; the "Traceback" line and indented lines above it are
skipped when comparing, because they differ between machines. Inside an
output line, ... matches anything (handy for memory addresses like 0x7f3a...).

Blocks marked ```python norun are not run (use it for input(), files, etc.).
"""

import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FENCE = re.compile(r"^```(\w*)\s*(.*)$")


def examples(path: Path):
    """Yield (line number, code, expected output or None) for each runnable block."""
    lines = path.read_text(encoding="utf-8").split("\n")
    blocks = []  # (line number, language, flags, body)
    i = 0
    while i < len(lines):
        if m := FENCE.match(lines[i]):
            start, lang, flags = i + 1, m.group(1) or "python", m.group(2).split()
            body = []
            i += 1
            while i < len(lines) and lines[i].rstrip() != "```":
                body.append(lines[i])
                i += 1
            blocks.append((start, lang, flags, "\n".join(body)))
        i += 1

    for n, (line, lang, flags, body) in enumerate(blocks):
        if lang not in ("python", "py") or "norun" in flags:
            continue
        following = blocks[n + 1] if n + 1 < len(blocks) else None
        expected = following[3] if following and following[1] == "output" else None
        yield line, body, expected


def comparable(text: str) -> list[str]:
    """Lines of output to compare: no traceback header or indented frame lines."""
    keep = [line.rstrip() for line in text.split("\n")
            if not line.startswith(("Traceback (most recent call last)", " ", "\t"))]
    while keep and not keep[-1]:
        keep.pop()
    return keep


def matches(expected: list[str], actual: list[str]) -> bool:
    """Compare line by line; '...' in an expected line matches any text."""
    if len(expected) != len(actual):
        return False
    for want, got in zip(expected, actual):
        pattern = ".*".join(map(re.escape, want.split("...")))
        if not re.fullmatch(pattern, got):
            return False
    return True


def run(code: str) -> tuple[str, bool]:
    """Run `code` in a fresh Python; return (what it printed, whether it crashed)."""
    with tempfile.TemporaryDirectory() as tmp:
        result = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True,
                                text=True, timeout=15, cwd=tmp)
    output = result.stdout
    if result.returncode != 0:
        last = result.stderr.strip().split("\n")[-1] if result.stderr.strip() else f"exit code {result.returncode}"
        output += ("" if output.endswith("\n") or not output else "\n") + last
    return output, result.returncode != 0


def main(argv: list[str]) -> int:
    files = [Path(a).resolve() for a in argv] or sorted((ROOT / "content").rglob("*.md"))
    checked, failures = 0, 0
    for path in files:
        rel = path.relative_to(ROOT).as_posix()
        for line, code, expected in examples(path):
            checked += 1
            try:
                actual, crashed = run(code)
            except subprocess.TimeoutExpired:
                failures += 1
                print(f"FAIL {rel}:{line}  took longer than 15 seconds")
                continue
            if expected is None:
                if crashed:  # no output block, yet the code failed: a broken example
                    failures += 1
                    print(f"FAIL {rel}:{line}  crashed with {actual.strip().splitlines()[-1]!r}, "
                          "but no ```output block shows that")
                continue
            if not matches(comparable(expected), comparable(actual)):
                failures += 1
                print(f"FAIL {rel}:{line}")
                print("  shown in the wiki:")
                print("".join(f"    {l}\n" for l in comparable(expected)) or "    (nothing)\n", end="")
                print("  what Python actually prints:")
                print("".join(f"    {l}\n" for l in comparable(actual)) or "    (nothing)\n", end="")
    print(f"Checked {checked} examples: {checked - failures} passed, {failures} failed "
          f"(Python {sys.version.split()[0]})")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
