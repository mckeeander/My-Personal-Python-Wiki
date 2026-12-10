---
title: elif
summary: Short for "else if": another condition to try when the ones above it were false.
signature: elif condition:
related: [if, else, match]
status: draft
---
`elif` adds another branch to an [[if]]. Python checks the conditions from top to bottom and runs the first one that's true. It skips the rest.

```python
def grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    else:
        return "F"

print(grade(95), grade(85), grade(72), grade(10))
```

```output
A B C F
```

`grade(95)` is also `>= 80`, but only the first true branch runs.

## `elif` vs several `if`s

Separate `if`s are each checked on their own, so more than one can run.

```python
n = 15
if n % 3 == 0:
    print("fizz")
if n % 5 == 0:
    print("buzz")

if n % 3 == 0:
    print("only this")
elif n % 5 == 0:
    print("skipped")
```

```output
fizz
buzz
only this
```

## Long `elif` chains

When you're comparing one value against many options, a dict lookup or [[match]] is often clearer than ten `elif`s.
