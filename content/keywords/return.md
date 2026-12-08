---
title: return
summary: Ends a function and sends a value back to whoever called it.
signature: return value
related: [def, yield, None]
status: draft
---
`return` does two things: it stops the function immediately, and it hands a value back to the caller.

```python
def double(n):
    return n * 2

result = double(21)
print(result)
print(double(double(5)))
```

```output
42
20
```

## Returning several values

Separate them with commas. Python packs them into a tuple, and you can unpack them on the other side.

```python
def stats(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

low, high, avg = stats([4, 8, 6])
print(low, high, avg)
```

```output
4 8 6.0
```

## Returning early

Code after `return` doesn't run, which makes early exits a clean way to handle special cases.

```python
def describe(n):
    if n < 0:
        return "negative"
    if n == 0:
        return "zero"
    return "positive"

print(describe(-3), describe(0), describe(9))
```

```output
negative zero positive
```

## `return` vs `print`

`print` shows a value on screen; `return` gives it to the program. A function that only prints can't have its result stored or used in further calculations. No `return` at all means the function returns [[None]].
