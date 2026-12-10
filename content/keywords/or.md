---
title: or
summary: Logical OR. True if either side is truthy. Stops early if the left side is truthy.
signature: a or b
related: [and, not, any()]
status: draft
---
`or` is truthy when at least one side is.

```python
day = "sat"
print(day == "sat" or day == "sun")
print(day in ("sat", "sun"))
```

```output
True
True
```

The second line is a shorter way to check whether a value is one of several options.

## It returns one of its operands

`or` returns the **first truthy value**, or the **last value** if none are truthy. This gives a shortcut for defaults:

```python
name = ""
print(name or "anonymous")
print(0 or None or "last")
```

```output
anonymous
last
```

## Gotcha: falsy-but-valid values

`x or default` replaces *every* falsy value, including `0` and `""`, which might be real answers.

```python
volume = 0
print(volume or 50)
print(50 if volume is None else volume)
```

```output
50
0
```

## Gotcha: `or` doesn't distribute

`if color == "red" or "blue":` is always true, because it means `(color == "red") or ("blue")`, and `"blue"` is truthy.

```python
color = "green"
print(bool(color == "red" or "blue"))
print(color in ("red", "blue"))
```

```output
True
False
```
