---
title: comprehension
summary: A compact way to build a list, dict or set from a loop, in one expression.
aliases: [comprehensions, list comprehension, list comprehensions]
related: [for, generator, map(), filter()]
status: draft
---
A **comprehension** builds a new collection by looping over an iterable, with an optional filter, all inside brackets.

```python
squares = [n * n for n in range(5)]
evens = [n for n in range(10) if n % 2 == 0]
lengths = {w: len(w) for w in ["ox", "bear"]}
letters = {c for c in "banana"}
print(squares)
print(evens)
print(lengths)
print(sorted(letters))
```

```output
[0, 1, 4, 9, 16]
[0, 2, 4, 6, 8]
{'ox': 2, 'bear': 4}
['a', 'b', 'n']
```

It reads left to right like a sentence: "`n * n` **for** each `n` **in** `range(5)`". Here's the same list built with a loop:

```python
squares = []
for n in range(5):
    squares.append(n * n)
print(squares)
```

```output
[0, 1, 4, 9, 16]
```

Round brackets give a *generator expression* instead, which is lazy. When a comprehension needs nested loops and several conditions, a normal loop is often easier to read.
