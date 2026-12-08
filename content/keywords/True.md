---
title: True
summary: The boolean value for "yes". It's also equal to the integer 1.
related: [False, None, bool(), if]
status: draft
---
`True` is one of the two boolean values (the other is [[False]]). Comparisons produce it, and `if` and `while` run their block when a condition is true.

```python
print(3 > 2)
print("a" in "cat")
print(type(True))
```

```output
True
True
<class 'bool'>
```

It's a keyword, so it's spelled with a capital T and you can't assign to it. `true` (lowercase) is just an undefined name.

```python
print(true)
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
NameError: name 'true' is not defined. Did you mean: 'True'?
```

## `True` is `1`

`bool` is a subclass of `int`, so `True` behaves like `1` in arithmetic. Adding up booleans counts how many are true.

```python
print(True == 1, True + True)
answers = [True, False, True]
print(sum(answers), "correct")
```

```output
True 2
2 correct
```

## Gotcha: don't write `== True`

`if done == True:` works but is redundant; `if done:` says the same thing. To check for exactly `True` (not just any truthy value), use `is True`.
