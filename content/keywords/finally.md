---
title: finally
summary: A block that always runs after try, whether or not an exception happened.
signature: finally:
related: [try, except, with]
status: draft
---
`finally` is for clean-up that must happen no matter what: closing files, releasing locks, printing a summary. It runs whether the `try` succeeded, raised an exception, or even hit `return`.

```python
def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "oops"
    finally:
        print("finished dividing", a, b)

print(divide(6, 3))
print(divide(1, 0))
```

```output
finished dividing 6 3
2.0
finished dividing 1 0
oops
```

The `finally` message printed *before* the result, because it runs on the way out of the function.

## Even when the error isn't caught

```python
try:
    print("working")
    raise ValueError("bad")
finally:
    print("cleaning up")
```

```output
working
cleaning up
Traceback (most recent call last):
  File "<string>", line 3, in <module>
ValueError: bad
```

The exception still crashes the program, but only after `finally` ran.

## `finally` vs `with`

For files and similar resources, a [[with]] block does the clean-up for you and is usually clearer. Reach for `finally` when there's no context manager for what you need to undo.
