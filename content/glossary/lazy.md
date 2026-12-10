---
title: lazy
summary: Works out values only when they're asked for, instead of all at once up front.
aliases: [lazy evaluation, lazily]
related: [iterator, zip(), range]
status: draft
---
A **lazy** object doesn't work out its results until you ask for them. [[range]], [[zip()]], [[enumerate]], `map()`, `filter()` and generators are lazy. This saves memory: `range(1_000_000_000)` takes up almost no space, because the numbers are made one at a time.

```python
big = range(1_000_000_000)
print(big[5])
print(len(big))
```

```output
5
1000000000
```
