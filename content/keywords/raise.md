---
title: raise
summary: Raises an exception to signal that something went wrong.
signature: raise ExceptionType("message")
related: [try, except, assert, from]
status: draft
---
`raise` stops the code and sends an exception up the call stack until something catches it. If nothing does, the program crashes with a traceback.

```python
def set_age(age):
    if age < 0:
        raise ValueError(f"age can't be negative: {age}")
    return age

print(set_age(30))
set_age(-1)
```

```output
30
Traceback (most recent call last):
  File "<string>", line 7, in <module>
  File "<string>", line 3, in set_age
ValueError: age can't be negative: -1
```

## Choosing the exception type

Pick the built-in that best describes the problem:

| Type | Use when |
|---|---|
| `ValueError` | right type, wrong value (`int("abc")`) |
| `TypeError` | wrong type entirely (`len(5)`) |
| `KeyError` / `IndexError` | lookup failed |
| `NotImplementedError` | a method subclasses must fill in |

Or make your own: `class InsufficientFunds(Exception): pass`.

## Re-raising

A bare `raise` inside `except` raises the current exception again. Use it after doing something with the error, like logging it.

```python
try:
    try:
        1 / 0
    except ZeroDivisionError:
        print("logging the problem")
        raise
except ZeroDivisionError as err:
    print("still raised:", err)
```

```output
logging the problem
still raised: division by zero
```

## `raise ... from`

`raise NewError(...) from err` keeps the original error attached as the cause, so the traceback shows both. See [[from]].
