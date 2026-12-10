---
title: functools
summary: Tools for working with functions: caching results, fixing arguments in advance, and writing decorators properly.
signature: import functools
related: [Decorators, Higher-order functions, Closures, itertools, lambda]
order: 03
status: draft
---
`functools` holds tools that take functions and give back new or improved functions. Most of them are [[Decorators|decorators]] or [[Higher-order functions|higher-order functions]].

### functools.cache()

Remembers each result. When you call the function again with the same arguments, it returns the saved answer instead of working it out again. New in Python 3.9.

```python
from functools import cache

@cache
def slow_square(n):
    print("computing", n)
    return n * n

print(slow_square(4))
print(slow_square(4))   # no "computing" this time
```

```output
computing 4
16
16
```

The arguments must be [[hashable]], because they're used as dict keys behind the scenes.

### functools.lru_cache()

The same as `cache`, but it can keep only the `maxsize` most recently used results, so memory can't grow forever. `lru_cache(maxsize=None)` is the same as `cache`.

It turns a slow [[Recursion|recursive]] function into a fast one. Without the cache, `fib(80)` would take billions of calls.

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
print(fib.cache_info())
```

```output
23416728348467685
CacheInfo(hits=78, misses=81, maxsize=None, currsize=81)
```

### functools.partial()

Makes a new function with some arguments already filled in.

```python
from functools import partial

def power(base, exp):
    return base ** exp

square = partial(power, exp=2)
print(square(5), square(9))
```

```output
25 81
```

### functools.reduce()

Combines a list into one value by applying a function to a running result and the next item: `((1 * 2) * 3) * 4`.

```python
from functools import reduce

print(reduce(lambda total, n: total * n, [1, 2, 3, 4]))
```

```output
24
```

Often a built-in says it more clearly: [[sum()]], [[max()]], `math.prod()` or `"".join()`. Use `reduce` when none of those fit.

### functools.wraps()

Use it inside every decorator you write. A decorator replaces your function with a `wrapper`, so without `@wraps`, the function's name and docstring become the wrapper's.

```python
from functools import wraps

def shout(func):
    @wraps(func)
    def wrapper(*args):
        return func(*args).upper()
    return wrapper

@shout
def greet(name):
    """Say hello."""
    return f"hello {name}"

print(greet("ana"), greet.__name__, greet.__doc__)
```

```output
HELLO ANA greet Say hello.
```

If you remove the `@wraps(func)` line, `greet.__name__` prints `wrapper` instead. That makes error messages and debugging confusing.

### functools.cached_property()

A [[property]] that runs once per object, then stores the result as a normal attribute.

```python
from functools import cached_property

class Circle:
    def __init__(self, r):
        self.r = r

    @cached_property
    def area(self):
        print("calculating")
        return 3.14159 * self.r ** 2

c = Circle(2)
print(c.area)
print(c.area)
```

```output
calculating
12.56636
12.56636
```

### functools.total_ordering()

Write `__eq__` and one of `__lt__`, `__le__`, `__gt__` or `__ge__`. This class decorator fills in the other comparisons for you.

```python
from functools import total_ordering

@total_ordering
class Version:
    def __init__(self, major, minor):
        self.key = (major, minor)

    def __eq__(self, other):
        return self.key == other.key

    def __lt__(self, other):
        return self.key < other.key

print(Version(1, 2) >= Version(1, 0))   # >= was never written
```

```output
True
```
