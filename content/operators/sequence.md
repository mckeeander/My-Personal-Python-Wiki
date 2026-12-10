---
title: Sequence operators
summary: Indexing [i], slicing [a:b:c], + to join, * to repeat, and * / ** to unpack.
aliases: [indexing, concatenation, repetition, star unpacking, "[]"]
related: [slicing, index, unpacking, list, str]
order: 7
status: draft
---
Sequences (lists, tuples, strings, ranges and bytes) share these operators:

| Operation | Example | Result |
|---|---|---|
| index | `"hello"[1]` | `'e'` |
| negative index | `"hello"[-1]` | `'o'` |
| slice | `"hello"[1:4]` | `'ell'` |
| concatenate | `[1] + [2]` | `[1, 2]` |
| repeat | `"ab" * 3` | `'ababab'` |
| length | `len("hello")` | `5` |
| membership | `"h" in "hello"` | `True` |

```python
word = "python"
print(word[0], word[-2], word[2:], word[::2])
print((1, 2) + (3,), [0] * 3)
```

```output
p o thon pto
(1, 2, 3) [0, 0, 0]
```

## Indexing past the end

Indexing past the end raises `IndexError`. Slicing past the end just stops at the end.

```python
items = [1, 2, 3]
print(items[1:100])
print(items[10])
```

```output
[2, 3]
Traceback (most recent call last):
  File "<string>", line 3, in <module>
IndexError: list index out of range
```

## Unpacking with `*` and `**`

In a call or a literal, `*` spreads an iterable into separate items. `**` spreads a dict into keyword arguments or key-value pairs.

```python
nums = [1, 2, 3]
print(*nums, sep=" + ")
print([0, *nums, *"ab"])
base = {"x": 1}
print({**base, "y": 2})
```

```output
1 + 2 + 3
[0, 1, 2, 3, 'a', 'b']
{'x': 1, 'y': 2}
```

## Gotcha: repeating lists of lists

`*` repeats **references**, so a grid made with `[[0] * 3] * 3` has three references to one row.

```python
grid = [[0] * 3] * 3
grid[0][0] = 9
print(grid)
good = [[0] * 3 for _ in range(3)]
good[0][0] = 9
print(good)
```

```output
[[9, 0, 0], [9, 0, 0], [9, 0, 0]]
[[9, 0, 0], [0, 0, 0], [0, 0, 0]]
```

A comprehension makes a fresh row each time.
