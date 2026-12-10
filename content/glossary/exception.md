---
title: exception
summary: An object that signals an error and interrupts normal flow until it's handled.
aliases: [exceptions, error, errors]
related: [try, except, raise, traceback]
status: draft
---
When something goes wrong, Python **raises** an exception: an object that describes the problem. It stops the current code and goes back up through the function calls until a `try`/`except` catches it. If nothing does, the program ends and prints a traceback.

```python
try:
    [1, 2, 3][10]
except IndexError as err:
    print(type(err).__name__, "-", err)
```

```output
IndexError - list index out of range
```

Exceptions are classes arranged in a family tree (`KeyError` is a kind of `LookupError`, which is a kind of `Exception`), so catching a parent catches its children too. You can raise your own with [[raise]].
