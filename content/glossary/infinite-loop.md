---
title: infinite loop
summary: A loop that never stops, usually because its condition never becomes false.
aliases: [infinite loops, endless loop]
related: [Loops, while, break]
status: draft
---
An **infinite loop** runs forever. Sometimes that's on purpose, like `while True:` with a [[break]] inside. Usually it's a bug: nothing in the loop changes the condition.

```python norun
n = 5
while n > 0:
    print(n)   # forgot n -= 1, so n is always 5
```

Press `Ctrl+C` to stop a stuck program. See [[Loops]].
