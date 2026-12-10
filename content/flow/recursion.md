---
title: Recursion
summary: A function that calls itself, solving a problem by breaking it into smaller copies of the same problem.
order: 08
aliases: [recursive function]
related: [Functions, RecursionError, def]
status: draft
---
A recursive function solves a problem by solving a **smaller version of the same problem**. It keeps going until the problem is simple enough to answer directly.

Every recursive function has two parts:

1. A **base case** that returns without calling itself.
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

Recursion fits things that contain smaller versions of themselves, like folders inside folders or lists inside lists:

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

This is much harder with plain loops, because you don't know how deep the nesting goes.

## The limits

- Without a base case (or if the input never gets smaller), it keeps calling itself until [[RecursionError]], at about 1000 levels deep.
- Some recursive solutions repeat a lot of work. A simple Fibonacci function works out the same values over and over. `@functools.cache` fixes that:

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

For simple counting, a loop is usually clearer and faster in Python. Use recursion when the *data* is recursive.
