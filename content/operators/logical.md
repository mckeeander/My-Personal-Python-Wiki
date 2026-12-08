---
title: Logical operators
summary: and, or and not combine conditions; and/or short-circuit and return one of their operands.
aliases: [logical, boolean operators, short-circuit]
related: [and, or, not, bool, Operator precedence]
order: 3
status: draft
---
The three logical operators are keywords: [[and]], [[or]] and [[not]].

| Expression | Result |
|---|---|
| `a and b` | `a` if `a` is falsy, otherwise `b` |
| `a or b` | `a` if `a` is truthy, otherwise `b` |
| `not a` | `True` if `a` is falsy, otherwise `False` |

## Truth table

```python
for a in (True, False):
    for b in (True, False):
        print(a, b, "| and:", a and b, " or:", a or b)
```

```output
True True | and: True  or: True
True False | and: False  or: True
False True | and: False  or: True
False False | and: False  or: False
```

## They return operands, not just booleans

```python
print(0 or "default")
print("first" and "second")
print([] and "never")
print(not "text")
```

```output
default
second
[]
False
```

Only `not` always returns `True`/`False`.

## Short-circuiting

Python stops as soon as the answer is known, so the right side may never run. That makes guards safe.

```python
def loud(value):
    print("evaluated", value)
    return value

print(loud(False) and loud(True))
print(loud(True) or loud(False))
```

```output
evaluated False
False
evaluated True
True
```

## Precedence

`not` binds tightest, then `and`, then `or`: `a or b and not c` means `a or (b and (not c))`. Add brackets when mixing them; it costs nothing and saves the reader from remembering.

For many conditions at once, see [[all()]] and [[any()]].
