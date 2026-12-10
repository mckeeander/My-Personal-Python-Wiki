---
title: assert
summary: Checks that something is true and stops with an AssertionError if it isn't.
signature: assert condition, message
related: [raise, try, if]
status: draft
---
`assert` states something you believe must be true at that point. If it's false, Python raises `AssertionError` with your message, if you gave one. It's a quick way to catch bugs early.

```python
def average(nums):
    assert len(nums) > 0, "need at least one number"
    return sum(nums) / len(nums)

print(average([2, 4]))
print(average([]))
```

```output
3.0
Traceback (most recent call last):
  File "<string>", line 6, in <module>
  File "<string>", line 2, in average
AssertionError: need at least one number
```

## Tests use it everywhere

Testing tools like pytest are built around plain `assert` statements.

```python
def add(a, b):
    return a + b

assert add(2, 3) == 5
assert add(-1, 1) == 0
print("all tests passed")
```

```output
all tests passed
```

## Gotcha: asserts can be switched off

Running Python with `-O` (optimise) removes every `assert`, and the built-in constant `__debug__` becomes `False`. So never use `assert` to check user input or anything that must always be checked. Use `if` and `raise` for that.

## Gotcha: no parentheses

`assert (x > 0, "message")` is a tuple. A non-empty tuple is always truthy, so it never fails. Python even warns you about it.
