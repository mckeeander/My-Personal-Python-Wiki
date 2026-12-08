---
title: set()
summary: Makes a set: an unordered collection of unique items with fast membership tests.
signature: set(iterable=())
related: [frozenset(), dict(), list(), hash()]
status: draft
---
A set keeps each value only once and doesn't care about order. `set()` builds one from any iterable, which makes it the quickest way to remove duplicates.

```python
print(set([3, 1, 3, 2, 1]))
print(len(set("mississippi")))
print(sorted(set("mississippi")))
```

```output
{1, 2, 3}
4
['i', 'm', 'p', 's']
```

## Set maths

Sets support union, intersection and difference, with operators or methods.

```python
a = {1, 2, 3}
b = {2, 3, 4}
print(a | b)
print(a & b)
print(a - b)
print(a ^ b)
```

```output
{1, 2, 3, 4}
{2, 3}
{1}
{1, 4}
```

`|` is "in either", `&` "in both", `-` "in the first only", `^` "in exactly one".

## Fast `in`

Checking `x in some_set` takes the same time however big the set is, unlike a list, which checks items one by one. Items must be hashable.

## Gotcha: `{}` is a dict, not a set

```python
print(type({}))
print(type(set()))
print(type({1}))
```

```output
<class 'dict'>
<class 'set'>
<class 'set'>
```

An empty set must be written `set()`.
