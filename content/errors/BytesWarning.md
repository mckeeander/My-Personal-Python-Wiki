---
title: BytesWarning
summary: Warns when bytes and str are compared or str() is called on bytes. Only with python -b.
parent: Warning
related: [bytes, str, Warning]
status: draft
---
In Python 3, `b"hi" == "hi"` is simply `False`, which can hide a bug: you meant to compare text, but one side was bytes. Running with `-b` makes Python warn about it.

```python
print(b"hi" == "hi")
print(str(b"hi"))
```

```output
False
b'hi'
```

```python nobrowser
import subprocess, sys
result = subprocess.run([sys.executable, "-b", "-c", "b'hi' == 'hi'"],
                        capture_output=True, text=True)
print("BytesWarning" in result.stderr)
```

```output
True
```

Decode bytes to text first: `b"hi".decode("utf-8") == "hi"`.
