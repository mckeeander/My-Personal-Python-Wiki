---
title: memoization
summary: Saving a function's results so repeat calls with the same arguments are instant.
aliases: [memoize, memoisation, caching]
related: [functools, Recursion]
status: draft
---
**Memoization** stores each result a function works out, keyed by its arguments. The next call with the same arguments returns the stored answer instead of working it out again. It turns slow [[Recursion|recursive]] functions into fast ones.

```python
from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
```

```output
23416728348467685
```

Without `@cache`, `fib(80)` would take billions of calls. See [[functools]].
