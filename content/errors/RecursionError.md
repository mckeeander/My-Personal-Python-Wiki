---
title: RecursionError
summary: Raised when functions call each other too deeply. Usually a recursion with no stopping point.
parent: RuntimeError
related: [def, RuntimeError]
status: draft
---
Each function call uses some memory on the *call stack*. Python stops at about 1000 nested calls and raises `RecursionError`, so the program doesn't crash.

```python
def countdown(n):
    if n % 300 == 0:
        print(n)
    countdown(n - 1)

countdown(900)
```

```output
900
600
300
0
Traceback (most recent call last):
  File "<string>", line 6, in <module>
  File "<string>", line 4, in countdown
RecursionError: maximum recursion depth exceeded
```

There's no `if n == 0: return`, so it goes past 0 and only stops when Python runs out of room, somewhere below -90. The limit counts every call on the stack, so the exact number varies a little.

## How to fix it

- Make sure every recursive function has a **base case** that returns without recursing, and that each call gets closer to it.
- For problems that go very deep, rewrite the function with a loop.
- `sys.setrecursionlimit()` raises the limit, but only use it as a last resort.

```python
import sys
print(sys.getrecursionlimit())
```

```output
1000
```
