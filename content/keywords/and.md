---
title: and
summary: Logical AND. True only if both sides are truthy. Stops early if the left side is falsy.
signature: a and b
related: [or, not, if, all()]
status: draft
---
`and` combines two conditions. The result is truthy only when both are.

```python
age = 25
has_ticket = True
print(age >= 18 and has_ticket)
print(age >= 30 and has_ticket)
```

```output
True
False
```

## It returns one of its operands

`and` doesn't always return `True`/`False`. It returns the **first falsy value**, or the **last value** if all are truthy.

```python
print(3 and 5)
print(0 and 5)
print("" and "never seen")
```

```output
5
0

```

The empty string printed as a blank line.

## Short-circuiting

When the left side is falsy, Python doesn't evaluate the right side at all. That makes guards like this safe:

```python
items = []
if items and items[0] == "x":
    print("starts with x")
else:
    print("empty or not x")
```

```output
empty or not x
```

Without stopping early, `items[0]` would raise `IndexError` on the empty list.

## Chained comparisons

Instead of `0 < x and x < 10`, Python lets you write `0 < x < 10`.

```python
x = 7
print(0 < x < 10)
```

```output
True
```
