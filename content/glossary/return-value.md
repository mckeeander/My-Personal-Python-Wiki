---
title: return value
summary: What a function gives back to the code that called it.
aliases: [return values]
related: [return, Functions]
status: draft
---
The **return value** is what a function call becomes in the expression that called it. You send it back with [[return]]. A function without a `return` gives back `None`.

```python
def square(n):
    return n * n

result = square(4) + 1
print(result)
```

```output
17
```

Printing isn't returning: a function that only prints gives back `None`, so you can't use its answer in later calculations.
