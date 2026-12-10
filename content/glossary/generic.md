---
title: generic
summary: A type that takes other types as parameters, like list[int] or dict[str, float].
aliases: [generics, generic type, generic types, type parameter]
related: [Type hints, typing]
status: draft
---
A **generic** type is one you can fill in with other types in [[Type hints]]. `list` is generic: `list[int]` is a list of ints, `list[str]` a list of strings. `dict[str, float]` fills in the key and value types.

```python
def first[T](items: list[T]) -> T:
    return items[0]

print(first([3, 1, 2]))
```

```output
3
```

`T` is a type parameter (3.12+ syntax): whatever type goes in comes back out. See [[typing]].
