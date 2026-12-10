---
title: Logical operators
summary: and, or and not combine conditions. and/or stop early and return one of their operands.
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

Python stops as soon as it knows the answer, so the right side might never run. This makes guards safe:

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

`not` is applied first, then `and`, then `or`. So `a or b and not c` means `a or (b and (not c))`. When you mix them, add brackets so the reader doesn't have to remember the order.

For many conditions at once, see [[all()]] and [[any()]].
