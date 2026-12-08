---
title: Callables & context managers
summary: __call__ makes objects callable like functions; __enter__ and __exit__ make them work with "with".
order: 06
aliases: [__call__, __enter__, __exit__]
related: [Context managers, callable(), with, Closures]
status: draft
---
### object.__call__()

Makes instances callable with `()`, like functions. It's useful for "functions with memory", where a [[Closures|closure]] would get messy:

```python
class Counter:
    def __init__(self):
        self.count = 0
    def __call__(self, step=1):
        self.count += step
        return self.count

click = Counter()
click(); click(); click(5)
print(click.count, callable(click))
```

```output
7 True
```

Classes themselves are callable for this reason: `Counter()` calls the class's type, which runs `__new__` and `__init__`.

### object.__enter__()

Runs at the start of a `with` block. Its return value is what `as` receives (often `self`, but not always):

```python
class Indenter:
    def __init__(self):
        self.level = 0
    def __enter__(self):
        self.level += 1
        return self
    def __exit__(self, *exc):
        self.level -= 1
    def say(self, text):
        print("    " * self.level + text)

with Indenter() as out:
    out.say("one level")
    with out:
        out.say("two levels")
    out.say("back to one")
```

```output
    one level
        two levels
    back to one
```

### object.__exit__()

Runs when the `with` block ends, **even if it raised an error**. It receives three values describing the error (or three `None`s if there wasn't one). Returning `True` swallows the error:

```python
class Ignore:
    def __init__(self, *types):
        self.types = types
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc, tb):
        if exc_type is not None:
            print("caught", exc_type.__name__)
        return exc_type is not None and issubclass(exc_type, self.types)

with Ignore(ZeroDivisionError):
    1 / 0
print("still running")
```

```output
caught ZeroDivisionError
still running
```

This is how `contextlib.suppress` works. See [[Context managers]] for the simpler generator-based way to write these.
