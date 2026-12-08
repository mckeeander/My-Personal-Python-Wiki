---
title: Ellipsis
summary: The constant written ..., used as a placeholder and in slicing and type hints.
aliases: [...]
related: [pass, None]
order: 8
status: draft
---
`...` is a real value: the single object `Ellipsis`. On its own it does nothing, which makes it a popular placeholder.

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
- **Type hints**: `tuple[int, ...]` means "a tuple of ints, any length"; `Callable[..., str]` means "any arguments".
- **NumPy slicing**: `array[..., 0]` means "all the leading dimensions".
- **Docs and stubs**: `.pyi` stub files use `...` for every function body.
