---
title: LookupError
summary: The base class for failed lookups by index or key: IndexError and KeyError.
parent: Exception
related: [IndexError, KeyError]
status: draft
---
You'll never see a plain `LookupError`; you'll see [[IndexError]] (bad position in a sequence) or [[KeyError]] (missing key in a mapping). Catch `LookupError` to handle both.

```python
def safe_get(container, where):
    try:
        return container[where]
    except LookupError as err:
        return f"missing ({type(err).__name__})"

print(safe_get([1, 2], 5))
print(safe_get({"a": 1}, "z"))
print(safe_get({"a": 1}, "a"))
```

```output
missing (IndexError)
missing (KeyError)
1
```
