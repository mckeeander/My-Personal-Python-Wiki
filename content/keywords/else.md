---
title: else
summary: The "otherwise" branch of if, and the "it finished normally" branch of loops and try.
signature: else:
related: [if, elif, for, while, try, break]
status: draft
---
`else` is used in three places, and it means something slightly different in each.

## 1. With `if`: otherwise

```python
temp = 12
if temp > 20:
    print("warm")
else:
    print("bring a jacket")
```

```output
bring a jacket
```

## 2. With `for` and `while`: no `break` happened

A loop's `else` runs if the loop ended normally. It's skipped if the loop ended with [[break]]. This is useful for searches.

```python
def find(items, target):
    for i, item in enumerate(items):
        if item == target:
            print("found at", i)
            break
    else:
        print("not found")

find(["a", "b"], "b")
find(["a", "b"], "z")
```

```output
found at 1
not found
```

Think of it as "no break" rather than "else".

## 3. With `try`: no exception happened

In a [[try]] statement, `else` runs only if the `try` block raised nothing. When you put follow-up code there instead of inside `try`, you don't catch its errors by accident.

```python
try:
    n = int("42")
except ValueError:
    print("not a number")
else:
    print("parsed", n)
```

```output
parsed 42
```
