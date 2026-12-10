---
title: type alias
summary: A name for a type hint, so a long hint can be reused. Written with type in 3.12+.
aliases: [type aliases]
related: [type, Type hints]
status: draft
---
A **type alias** gives a name to a type hint, so you don't repeat a long one:

```python
type Point = tuple[float, float]

def distance(a: Point, b: Point) -> float:
    return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5

print(distance((0, 0), (3, 4)))
```

```output
5.0
```

Before 3.12, people wrote `Point = tuple[float, float]`, which still works. See [[type]].
