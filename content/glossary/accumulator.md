---
title: accumulator
summary: A variable that collects a result as a loop runs, like a running total.
aliases: [running total]
related: [Loops, sum()]
status: draft
---
An **accumulator** starts empty (or at zero) before a loop and gets added to each time through.

```python
total = 0
for price in [3, 5, 2]:
    total += price
print(total)
```

```output
10
```

`total` is the accumulator. The same pattern builds lists (`result.append(x)`) and strings. Built-ins like [[sum()]], [[max()]] and comprehensions often replace it.
