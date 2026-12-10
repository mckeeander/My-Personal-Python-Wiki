---
title: frozenset
summary: An immutable set. Hashable, so it can be a dict key or a member of another set.
related: [set, frozenset(), tuple, hashable]
order: 05
status: draft
---
A `frozenset` is to [[set]] what [[tuple]] is to [[list]]: the same idea, but it can't change. There's no literal syntax, so you make one with [[frozenset()]].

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

Set operations still work. They return new frozensets.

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

## Methods

A frozenset has the 8 set methods that don't change anything. Each returns a new frozenset or a boolean. The methods that modify a set (`add`, `remove`, `update`...) don't exist.

| Method | Same as | Details |
|---|---|---|
| `union()` | `\|` | [[set.union()]] |
| `intersection()` | `&` | [[set.intersection()]] |
| `difference()` | `-` | [[set.difference()]] |
| `symmetric_difference()` | `^` | [[set.symmetric_difference()]] |
| `issubset()` | `<=` | [[set.issubset()]] |
| `issuperset()` | `>=` | [[set.issuperset()]] |
| `isdisjoint()` | | [[set.isdisjoint()]] |
| `copy()` | | returns the same object, since it can't change |

```python
fs = frozenset([1, 2])
print(fs.copy() is fs)
```

```output
True
```

