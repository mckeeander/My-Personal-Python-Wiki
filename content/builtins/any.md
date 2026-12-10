---
title: any()
summary: Returns True if at least one item in an iterable is truthy.
signature: any(iterable)
related: [all(), bool(), filter()]
status: draft
---
`any()` returns `True` as soon as it finds one truthy item, and `False` if there are none. Like [[all()]], it stops early.

```python
print(any([0, "", 5]))
print(any([0, "", None]))
print(any([]))
```

```output
True
False
False
```

`any([])` is `False`, because an empty list has no truthy item.

## Asking "is there at least one?"

```python
words = ["cat", "giraffe", "ox"]
print(any(len(w) > 5 for w in words))
print(any(w.startswith("z") for w in words))
```

```output
True
False
```

## Why it stops early matters

It stops at the first match, so `any()` on a generator only does as much work as it needs to.

```python
def check(n):
    print("checking", n)
    return n > 1

print(any(check(n) for n in [1, 2, 3, 4]))
```

```output
checking 1
checking 2
True
```
