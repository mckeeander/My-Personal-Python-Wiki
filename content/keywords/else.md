---
title: else
summary: The "otherwise" branch of if, and the "it finished normally" branch of loops and try.
signature: else:
related: [if, elif, for, while, try, break]
status: draft
---
`else` shows up in three places, and means something slightly different in each.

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

A loop's `else` runs if the loop ended normally, and is skipped if it ended with [[break]]. It's perfect for searches.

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

In a [[try]] statement, `else` runs only if the `try` block raised nothing. Putting follow-up code there (instead of inside `try`) means you don't accidentally catch errors from it.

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
