---
title: from
summary: Imports specific names from a module; also used in raise ... from and yield from.
signature: from module import name
related: [import, as, raise, yield]
status: draft
---
`from` mostly appears in imports, where it lets you bring specific names straight into your code.

```python
from math import pi, sqrt
print(pi)
print(sqrt(16))
```

```output
3.141592653589793
4.0
```

Compare `import math`, after which you'd write `math.pi` and `math.sqrt`.

## Which style?

| Style | Use as | Good for |
|---|---|---|
| `import math` | `math.sqrt(2)` | clear where each name comes from |
| `from math import sqrt` | `sqrt(2)` | names you use a lot |
| `from math import *` | `sqrt(2)` | avoid: you can't tell what got imported |

## `raise ... from`

`raise NewError from original` links two exceptions, so the traceback shows both. See [[raise]].

```python
try:
    try:
        int("x")
    except ValueError as err:
        raise RuntimeError("config is broken") from err
except RuntimeError as err:
    print(err, "| caused by:", repr(err.__cause__))
```

```output
config is broken | caused by: ValueError("invalid literal for int() with base 10: 'x'")
```

## `yield from`

Inside a generator, `yield from other` yields every item from another iterable. See [[yield]].

```python
def both():
    yield from [1, 2]
    yield from "ab"

print(list(both()))
```

```output
[1, 2, 'a', 'b']
```
