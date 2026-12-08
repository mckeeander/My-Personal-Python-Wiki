---
title: EncodingWarning
summary: Warns when open() and similar are used without an explicit encoding. Opt-in.
since: 3.10
parent: Warning
related: [open(), UnicodeDecodeError, Warning]
status: draft
---
Without `encoding=`, `open()` uses the computer's default encoding, which is UTF-8 on Mac and Linux but often something else on Windows. A file that reads fine on one machine can break with [[UnicodeDecodeError]] on another.

`EncodingWarning` points out every such call, but only if you ask for it with `-X warn_default_encoding`:

```text
$ python3 -X warn_default_encoding script.py
script.py:1: EncodingWarning: 'encoding' argument not specified
```

```python nobrowser
import subprocess, sys
code = "open('x.txt', 'w').close()"
result = subprocess.run([sys.executable, "-X", "warn_default_encoding", "-c", code],
                        capture_output=True, text=True)
print("EncodingWarning" in result.stderr)
```

```output
True
```

The habit to build: always write `open(path, encoding="utf-8")` for text files.
