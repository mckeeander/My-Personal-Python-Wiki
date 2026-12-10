---
title: Exception
summary: The base class of all ordinary errors, and the right parent for your own exception classes.
signature: Exception(*args)
parent: BaseException
related: [BaseException, try, except, raise]
status: draft
---
Almost every error you'll see inherits from `Exception`. That makes `except Exception` the widest *reasonable* catch: it handles all errors but lets Ctrl+C and `sys.exit()` through.

```python
for bad in ["int('x')", "[][0]", "{}['k']", "1/0"]:
    try:
        eval(bad)
    except Exception as err:
        print(f"{type(err).__name__}: {err}")
```

```output
ValueError: invalid literal for int() with base 10: 'x'
IndexError: list index out of range
KeyError: 'k'
ZeroDivisionError: division by zero
```

## Your own exceptions

Subclass `Exception` (or a more specific built-in) to make errors that describe *your* program's problems.

```python
class InsufficientFunds(Exception):
    def __init__(self, needed):
        super().__init__(f"need {needed} more")
        self.needed = needed

try:
    raise InsufficientFunds(25)
except InsufficientFunds as err:
    print(err, "|", err.needed)
```

```output
need 25 more | 25
```

## Gotcha: catching everything hides bugs

`except Exception:` around a big block catches typos and logic errors too. Use it at the very top of a program (to log the error and keep running). Catch specific types everywhere else.
