---
title: with
summary: Sets something up, runs a block, and guarantees the clean-up happens, even after an error.
signature: with expression as name:
related: [open(), try, finally, as]
status: draft
---
`with` works with *context managers*: objects that know how to set something up and tear it down. The classic example is a file, which `with` closes for you when the block ends, no matter how it ends.

```python
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("saved\n")
    print("inside:", f.closed)
print("after:", f.closed)
```

```output
inside: False
after: True
```

## Why not just call `close()`?

If an error happens before your `close()` line, it never runs. `with` is like a `try`/`finally` written for you.

```python
try:
    with open("log.txt", "w", encoding="utf-8") as f:
        raise ValueError("crash mid-write")
except ValueError:
    print("closed anyway:", f.closed)
```

```output
closed anyway: True
```

## Several at once

```python
with open("a.txt", "w", encoding="utf-8") as a, open("b.txt", "w", encoding="utf-8") as b:
    a.write("A")
    b.write("B")
print(open("a.txt", encoding="utf-8").read() + open("b.txt", encoding="utf-8").read())
```

```output
AB
```

## Making your own

Any class with `__enter__` and `__exit__` methods is a context manager. The `contextlib` module makes simple ones from a generator function:

```python
from contextlib import contextmanager

@contextmanager
def announce(name):
    print("start", name)
    yield
    print("end", name)

with announce("task"):
    print("working")
```

```output
start task
working
end task
```
