---
title: ZeroDivisionError
summary: Raised when you divide or take a remainder by zero.
parent: ArithmeticError
related: [Arithmetic operators, divmod(), ArithmeticError]
status: draft
---
Dividing by zero has no answer, so `/`, `//`, `%` and [[divmod()]] raise `ZeroDivisionError` when the right side is zero.

```python
print(10 / 0)
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ZeroDivisionError: division by zero
```

## How to fix it

Check before dividing, or catch it when zero is unusual.

```python
def average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

print(average([]), average([4, 6]))

try:
    ratio = 5 / 0
except ZeroDivisionError:
    ratio = float("inf")
print(ratio)
```

```output
0 5.0
inf
```

The most common cause is an average or percentage over an empty list.
