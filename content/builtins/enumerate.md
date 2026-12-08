---
title: enumerate()
summary: Loops over an iterable and gives you each item's position along with the item.
signature: enumerate(iterable, start=0)
related: [for, zip(), range()]
status: draft
---
`enumerate()` pairs each item with a counter. It's the Pythonic replacement for `for i in range(len(items))`.

```python
for i, fruit in enumerate(["apple", "fig", "kiwi"]):
    print(i, fruit)
```

```output
0 apple
1 fig
2 kiwi
```

The `i, fruit` part unpacks each `(index, item)` pair into two names.

## Starting from 1

For human-friendly numbering, pass `start`.

```python
for n, task in enumerate(["wake up", "coffee"], start=1):
    print(f"{n}. {task}")
```

```output
1. wake up
2. coffee
```

## What it really gives you

`enumerate()` is lazy: it returns an iterator of tuples, produced one at a time.

```python
print(list(enumerate("ab")))
```

```output
[(0, 'a'), (1, 'b')]
```

## Why not `range(len(...))`?

Both work, but `enumerate` reads better, works on things that have no length (like files or generators), and avoids indexing mistakes.
