---
title: EncodingWarning
summary: Warns when open() and similar functions are used without an explicit encoding. Off by default.
since: 3.10
parent: Warning
related: [open(), UnicodeDecodeError, Warning]
status: draft
---
Without `encoding=`, `open()` uses the computer's default encoding. That's UTF-8 on Mac and Linux, but often something else on Windows. So a file that reads fine on one machine can fail with [[UnicodeDecodeError]] on another.

`EncodingWarning` points out every one of these calls, but only when you turn it on with `-X warn_default_encoding`:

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

Get into the habit of always writing `open(path, encoding="utf-8")` for text files.
