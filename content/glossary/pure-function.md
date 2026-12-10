---
title: pure function
summary: A function whose result depends only on its arguments, and that changes nothing else.
aliases: [pure functions]
related: [side effect, Functions]
status: draft
---
A **pure function** always returns the same result for the same arguments, and has no [[side effect|side effects]]: it doesn't print, change global variables, modify its arguments or touch files.

```python
def add_tax(price):
    return price * 1.2

print(add_tax(10))
```

```output
12.0
```

Pure functions are easy to test and reason about, because you only need to look at what goes in and what comes out.
