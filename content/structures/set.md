---
title: set
summary: An unordered collection of unique, hashable items, written {a, b, c}.
aliases: [sets]
related: [set(), frozenset, dict, hashable]
order: 04
status: draft
---
A set holds each value at most once, in no particular order. It's built for two jobs: removing duplicates, and fast "is this in here?" checks.

```python
tags = {"python", "wiki", "python"}
print(tags == {"wiki", "python"})
print(len(tags))
tags.add("learning")
tags.discard("wiki")
print(sorted(tags))
```

```output
True
2
['learning', 'python']
```

Sets have no indexes (`tags[0]` fails), because they have no order.

## Set operations

```python
mine = {"apple", "fig", "kiwi"}
yours = {"fig", "plum"}
print(sorted(mine & yours))
print(sorted(mine | yours))
print(sorted(mine - yours))
print({"fig"} <= mine)
```

```output
['fig']
['apple', 'fig', 'kiwi', 'plum']
['apple', 'kiwi']
True
```

`&` both, `|` either, `-` only the left, `^` only one, `<=` "is a subset of".

## Removing duplicates while keeping order

A set loses the order. To dedupe a list and keep the first-seen order, use a dict's keys.

```python
names = ["Ben", "Ana", "Ben", "Cal", "Ana"]
print(list(dict.fromkeys(names)))
```

```output
['Ben', 'Ana', 'Cal']
```

## Gotchas

- `{}` is an empty **dict**. An empty set is `set()`.
- Items must be hashable: no lists or dicts inside a set.
- `remove(x)` raises `KeyError` if `x` is missing; `discard(x)` doesn't.
