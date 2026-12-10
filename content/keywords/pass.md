---
title: pass
summary: Does nothing. A placeholder where Python needs a statement but you have nothing to put there.
signature: pass
related: [continue, def, class, Ellipsis]
status: draft
---
Python uses indentation for blocks, and a block can't be empty. `pass` fills the gap.

```python
def todo():
    pass

class Placeholder:
    pass

for n in range(3):
    pass

print(todo())
```

```output
None
```

## Typical uses

- Sketching code: write the function names first and fill them in later.
- Defining a simple exception or an empty class.
- Ignoring an error on purpose (be careful with this).

```python
class AppError(Exception):
    pass

try:
    raise AppError("something")
except AppError:
    pass
print("kept going")
```

```output
kept going
```

## `pass` vs `...`

`...` (the [[Ellipsis]]) also works as a placeholder body, and many people use it for "not written yet". `pass` reads as "empty on purpose".
