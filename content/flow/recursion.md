---
title: Recursion
summary: Functions that call themselves to solve a problem by breaking it into smaller copies.
order: 08
aliases: [recursive function]
related: [Functions, RecursionError, def]
status: draft
---
A recursive function solves a problem by solving a **smaller version of the same problem**, until it reaches a case simple enough to answer directly.

Every recursive function needs two parts:

1. A **base case** that returns without recursing.
2. A **recursive case** that calls itself on something smaller.

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

```output
120
```

`factorial(5)` is `5 * factorial(4)`, which is `5 * 4 * factorial(3)`, and so on down to `factorial(1)`, the base case.

## Where recursion shines: nested data

Recursion is natural for things that contain smaller versions of themselves, like folders in folders or lists in lists:

```python
def total(items):
    result = 0
    for item in items:
        if isinstance(item, list):
            result += total(item)
        else:
            result += item
    return result

print(total([1, [2, 3], [4, [5, [6]]]]))
```

```output
21
```

Doing that with plain loops is much harder, because you don't know how deep the nesting goes.

## The limits

- Without a base case (or if the input never shrinks), it recurses until [[RecursionError]], about 1000 levels deep.
- Some recursive solutions repeat work massively. Naive Fibonacci recomputes the same values again and again; `@functools.cache` fixes that:

```python
import functools

@functools.cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
```

```output
23416728348467685
```

For simple counting problems, a loop is usually clearer and faster in Python. Reach for recursion when the *data* is recursive.
