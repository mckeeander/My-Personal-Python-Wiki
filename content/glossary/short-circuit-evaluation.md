---
title: short-circuit evaluation
summary: and and or stop as soon as they know the answer, skipping the right side.
aliases: [short-circuiting, short circuit]
related: [Logical operators, and, or]
status: draft
---
With **short-circuit evaluation**, `and` stops at the first falsy value and `or` stops at the first truthy one. The right side only runs when it's needed.

```python
items = []
if items and items[0] > 5:
    print("big")
else:
    print("empty or small")
```

```output
empty or small
```

`items[0]` never runs on the empty list, so there's no [[IndexError]]. See [[Logical operators]].
