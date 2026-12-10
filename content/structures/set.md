---
title: set
summary: An unordered collection of unique, hashable items, written {a, b, c}.
aliases: [sets]
related: [set(), frozenset, dict, hashable]
order: 04
status: draft
---
A set holds each value at most once, in no particular order. It's used for two jobs: removing duplicates, and quickly checking whether something is in it.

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

Sets have no order, so they have no indexes (`tags[0]` fails).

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

`&` is in both, `|` is in either, `-` is only in the left, `^` is in only one, and `<=` means "is a subset of".

## Methods

Sets have 17 methods. Every operator has a matching method. The methods also accept any iterable (not just sets) and several arguments at once. The examples use numbers because small integers print in a predictable order.

### set.add()

Adds one item. Does nothing if it's already there.

```python
s = {1, 2}
s.add(3)
s.add(2)
print(s)
```

```output
{1, 2, 3}
```

### set.update()

Adds every item from one or more iterables. It's the same as `|=`.

```python
s = {1}
s.update([2, 3], range(3, 6))
print(s)
```

```output
{1, 2, 3, 4, 5}
```

### set.remove()

Removes an item. Raises `KeyError` if it's missing.

```python
s = {1, 2}
s.remove(1)
print(s)
s.remove(9)
```

```output
{2}
Traceback (most recent call last):
  File "<string>", line 4, in <module>
KeyError: 9
```

### set.discard()

Removes an item if it's there. Never raises.

```python
s = {1, 2}
s.discard(9)
s.discard(1)
print(s)
```

```output
{2}
```

### set.pop()

Removes and returns an **arbitrary** item (you can't choose which). It raises `KeyError` on an empty set.

```python
s = {42}
print(s.pop(), s)
```

```output
42 set()
```

### set.clear()

Removes every item.

```python
s = {1, 2}
s.clear()
print(s)
```

```output
set()
```

### set.copy()

Returns a shallow copy.

```python
a = {1, 2}
b = a.copy()
b.add(3)
print(a, b)
```

```output
{1, 2} {1, 2, 3}
```

### set.union()

Items in **any** of the sets. Same as `|`.

```python
print({1, 2}.union([2, 3], (4,)))
```

```output
{1, 2, 3, 4}
```

### set.intersection()

Items in **all** of the sets. Same as `&`.

```python
print({1, 2, 3}.intersection([2, 3, 4], {3, 9}))
```

```output
{3}
```

### set.difference()

Items in this set but **not** in the others. Same as `-`.

```python
print({1, 2, 3, 4}.difference({2}, [4]))
```

```output
{1, 3}
```

### set.symmetric_difference()

Items in exactly **one** of the two sets. Same as `^`.

```python
print({1, 2, 3}.symmetric_difference({3, 4}))
```

```output
{1, 2, 4}
```

### set.intersection_update()

Keeps only items also found in the others, changing the set in place. Same as `&=`.

```python
s = {1, 2, 3}
s.intersection_update({2, 3, 4})
print(s)
```

```output
{2, 3}
```

### set.difference_update()

Removes every item found in the others, in place. Same as `-=`.

```python
s = {1, 2, 3}
s.difference_update([1, 3])
print(s)
```

```output
{2}
```

### set.symmetric_difference_update()

Keeps items in exactly one of the two sets, in place. Same as `^=`.

```python
s = {1, 2}
s.symmetric_difference_update({2, 3})
print(s)
```

```output
{1, 3}
```

### set.issubset()

`True` if every item of this set is in the other. Same as `<=` (and `<` means "subset but not equal").

```python
print({1, 2}.issubset({1, 2, 3}), {1, 2} <= {1, 2}, {1, 2} < {1, 2})
```

```output
True True False
```

### set.issuperset()

`True` if this set contains every item of the other. Same as `>=`.

```python
print({1, 2, 3}.issuperset([1, 3]))
```

```output
True
```

### set.isdisjoint()

`True` if the two sets have **no** items in common.

```python
print({1, 2}.isdisjoint({3, 4}), {1, 2}.isdisjoint({2}))
```

```output
True False
```

## Removing duplicates while keeping order

A set doesn't keep order. To remove duplicates from a list and keep the order items first appeared in, use a dict's keys.

```python
names = ["Ben", "Ana", "Ben", "Cal", "Ana"]
print(list(dict.fromkeys(names)))
```

```output
['Ben', 'Ana', 'Cal']
```

## Gotchas

- `{}` is an empty **dict**. An empty set is `set()`.
- Items must be hashable, so a set can't hold lists or dicts.
- `remove(x)` raises `KeyError` if `x` is missing. `discard(x)` doesn't.
