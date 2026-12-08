---
title: traceback
summary: The error report Python prints when an exception isn't caught, showing where it happened.
aliases: [tracebacks, stack trace]
related: [exception, try, raise]
status: draft
---
A **traceback** is Python's report of an uncaught exception. Read it **from the bottom up**:

```text
Traceback (most recent call last):
  File "shop.py", line 8, in <module>
    total = checkout(cart)
  File "shop.py", line 4, in checkout
    return sum(prices[item] for item in cart)
KeyError: 'kiwi'
```

1. The **last line** says what went wrong: a `KeyError` for `'kiwi'`.
2. The lines above show **where**: line 4, inside `checkout`.
3. Further up is the chain of calls that led there: `checkout` was called from line 8.

The "most recent call last" means the deepest call is at the bottom, right above the error. In your own code the useful line is usually the lowest one that points at *your* file.
