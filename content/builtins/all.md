---
title: all()
summary: Returns True if every item in an iterable is truthy (or the iterable is empty).
signature: all(iterable)
related: [any(), bool(), filter()]
status: draft
---
`all()` checks every item and returns `True` only if none of them are falsy. It stops at the first falsy item, so it doesn't waste time checking the rest.

```python
print(all([1, 2, 3]))
print(all([1, 0, 3]))
print(all(["a", ""]))
```

```output
True
False
False
```

## With a generator expression

The most common pattern: ask a yes/no question about every item.

```python
scores = [72, 88, 95, 61]
print(all(s >= 60 for s in scores))
print(all(s >= 70 for s in scores))
```

```output
True
False
```

## Gotcha: empty means `True`

`all([])` is `True`. There are no items that fail the test, so "all of them pass" counts as true. This is called *vacuous truth*. If an empty list should mean "no", check for it separately.

```python
print(all([]))
```

```output
True
```
