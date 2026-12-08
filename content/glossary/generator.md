---
title: generator
summary: A lazy iterator made by a function with yield, or by a (generator expression).
aliases: [generators, generator expression, generator function]
related: [yield, iterator, lazy, comprehension]
status: draft
---
A **generator** produces values one at a time, only when asked, instead of building them all up front. You make one with a function that uses [[yield]], or with a generator expression in round brackets.

```python
def squares(n):
    for i in range(n):
        yield i * i

print(list(squares(4)))
gen = (c.upper() for c in "abc")
print(next(gen), list(gen))
```

```output
[0, 1, 4, 9]
A ['B', 'C']
```

Generators are iterators, so they can only be used once. Their big advantage is memory: `sum(x * x for x in range(10**8))` never holds a hundred million numbers at once.
