---
title: Context managers
summary: The with statement, which sets something up and guarantees it's cleaned up afterwards.
order: 15
aliases: [with statement, contextmanager]
related: [with, open(), Files, Exception handling]
status: draft
---
Some things must be undone after use: files closed, locks released, settings restored. Forgetting, or an error happening halfway, leaves a mess. The [[with]] statement handles it for you.

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("hello")
print(f.closed)
```

```output
True
```

The file is closed when the block ends, **even if an error happens inside it**. It's the same as a `try`/`finally`, but shorter and impossible to forget.

## Several at once

```python
with open("a.txt", "w") as src, open("b.txt", "w") as dst:
    src.write("A"); dst.write("B")
print(open("a.txt").read() + open("b.txt").read())
```

```output
AB
```

## Writing your own the easy way

`contextlib.contextmanager` turns a generator into a context manager. Code before `yield` is setup; code after it is clean-up:

```python
from contextlib import contextmanager
import time

@contextmanager
def timer(label):
    start = time.perf_counter()
    try:
        yield
    finally:
        took = time.perf_counter() - start
        print(f"{label}: {'fast' if took < 1 else 'slow'}")

with timer("sum"):
    total = sum(range(100_000))
print(total)
```

```output
sum: fast
4999950000
```

Putting `yield` in `try`/`finally` makes the clean-up run even if the block raises.

## The class way

Under the hood, `with` calls two dunder methods: `__enter__` at the start (its return value goes after `as`) and `__exit__` at the end:

```python
class Tag:
    def __init__(self, name):
        self.name = name
    def __enter__(self):
        print(f"<{self.name}>")
        return self
    def __exit__(self, exc_type, exc, tb):
        print(f"</{self.name}>")
        return False

with Tag("p"):
    print("text")
```

```output
<p>
text
</p>
```

If `__exit__` returns `True`, it swallows the exception. Returning `False` (or nothing) lets it continue.

## Handy ones from the standard library

```python
from contextlib import suppress
import os

with suppress(FileNotFoundError):
    os.remove("does_not_exist.txt")
print("no crash")
```

```output
no crash
```
