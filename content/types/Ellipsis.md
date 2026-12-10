---
title: Ellipsis
summary: The constant written ..., used as a placeholder, in slicing and in type hints.
aliases: [...]
related: [pass, None]
order: 8
status: draft
---
`...` is a real value: the single object `Ellipsis`. On its own it does nothing, so it's often used as a placeholder.

```python
print(...)
print(... is Ellipsis)
print(type(...))

def not_written_yet():
    ...
print(not_written_yet())
```

```output
Ellipsis
True
<class 'ellipsis'>
None
```

## Where you'll see it

- **Placeholder bodies**, like [[pass]]: `def todo(): ...`
- **Type hints**: `tuple[int, ...]` means "a tuple of ints, any length". `Callable[..., str]` means "takes any arguments".
- **NumPy slicing**: `array[..., 0]` means "all the dimensions before this one".
- **Docs and stubs**: `.pyi` stub files use `...` as every function's body.
