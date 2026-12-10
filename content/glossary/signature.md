---
title: signature
summary: A function's name with its parameters, like zip(*iterables, strict=False).
aliases: [signatures, function signature]
related: [Function arguments, parameter]
status: draft
---
A function's **signature** is its name plus the [[parameter|parameters]] it takes, with their defaults and kinds. Entry pages show signatures at the top, like `sorted(iterable, /, *, key=None, reverse=False)`.

The `inspect` module can read one:

```python
import inspect

def greet(name, greeting="Hello"):
    pass

print(inspect.signature(greet))
```

```output
(name, greeting='Hello')
```

A `/` means the parameters before it are positional-only. A `*` means the ones after it are keyword-only. See [[Function arguments]].
