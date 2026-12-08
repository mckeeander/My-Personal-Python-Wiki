---
title: frozenset
summary: An immutable set. Hashable, so it can be a dict key or a member of another set.
related: [set, frozenset(), tuple, hashable]
order: 05
status: draft
---
A `frozenset` is to [[set]] what [[tuple]] is to [[list]]: the same idea, but unchangeable. There's no literal syntax, so you make one with [[frozenset()]].

```python
primary = frozenset({"red", "green", "blue"})
print("red" in primary)
print(sorted(primary | {"yellow"}))
print(type(primary | {"yellow"}).__name__)
```

```output
True
['blue', 'green', 'red', 'yellow']
frozenset
```

Set operations still work; they return new frozensets.

## When to use one

- As a **dict key** when the key is a group of things where order doesn't matter.
- Inside another set (a set of sets).
- For a constant collection that must never be modified.

```python
routes = {frozenset({"A", "B"}): 5, frozenset({"B", "C"}): 3}
print(routes[frozenset({"B", "A"})])
```

```output
5
```
