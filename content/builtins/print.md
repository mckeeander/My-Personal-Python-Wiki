---
title: print()
summary: Writes values to the screen (or a file), separated by spaces and ending with a newline.
signature: print(*objects, sep=' ', end='\n', file=None, flush=False)
related: [input(), str(), repr(), format()]
status: draft
---
`print()` converts each argument to text with [[str()]], puts a space between them, and adds a newline at the end.

```python
print("Hello")
print("a", 1, True, None)
print()
print("after the blank line")
```

```output
Hello
a 1 True None

after the blank line
```

## `sep` and `end`

`sep` goes between items. `end` goes after the last one.

```python
print("2026", "12", "08", sep="-")
print("no newline here", end=" | ")
print("same line")
print(*["x", "y", "z"], sep="")
```

```output
2026-12-08
no newline here | same line
xyz
```

`*["x", "y", "z"]` unpacks the list into three separate arguments.

## f-strings: the usual way to mix text and values

```python
name, score = "Ana", 9.5
print(f"{name} scored {score}")
print(f"{score = }")
```

```output
Ana scored 9.5
score = 9.5
```

`{score = }` (Python 3.8+) prints the expression and its value. It's useful for quick debugging.

## Gotcha: `print()` returns `None`

`print` shows a value. It doesn't give it back. When a function prints its answer instead of returning it, you can't use the answer in more calculations.

```python
result = print("hi")
print(result)
```

```output
hi
None
```
