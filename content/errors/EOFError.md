---
title: EOFError
summary: Raised when input() reaches the end of input without reading anything.
parent: Exception
related: [input(), open()]
status: draft
---
`input()` raises `EOFError` when there's no more input at all. Either the user pressed Ctrl+D (Ctrl+Z then Enter on Windows), or the program's input came from a file or pipe that ran out.

```python
import io, sys
sys.stdin = io.StringIO("only line\n")
print(input())
input()
```

```output
only line
Traceback (most recent call last):
  File "<string>", line 4, in <module>
EOFError: EOF when reading a line
```

(The example replaces `sys.stdin` with a one-line string so it can run on its own.)

## Handling it

```python norun
while True:
    try:
        line = input("> ")
    except EOFError:
        print("bye")
        break
```

Reading files doesn't raise `EOFError`. `file.read()` returns `""` at the end.
