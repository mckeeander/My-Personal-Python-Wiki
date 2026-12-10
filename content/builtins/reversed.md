---
title: reversed()
summary: Returns a lazy iterator that goes through a sequence backwards.
signature: reversed(seq)
related: [sorted(), iter(), range(), list()]
status: draft
---
`reversed()` goes through a sequence from the end to the start. It doesn't copy or change anything. It returns an iterator.

```python
for letter in reversed("abc"):
    print(letter)
print(list(reversed([1, 2, 3])))
print(list(reversed(range(3))))
```

```output
c
b
a
[3, 2, 1]
[2, 1, 0]
```

## Three ways to reverse a list

| Code | Result | Changes the original? |
|---|---|---|
| `reversed(items)` | lazy iterator | no |
| `items[::-1]` | new list | no |
| `items.reverse()` | `None` | **yes**, in place |

```python
items = [1, 2, 3]
print(items[::-1], items)
items.reverse()
print(items)
```

```output
[3, 2, 1] [1, 2, 3]
[3, 2, 1]
```

## Reversing a string

`reversed()` gives characters, so join them back together, or use a slice instead.

```python
print("".join(reversed("python")))
print("python"[::-1])
```

```output
nohtyp
nohtyp
```

## Gotcha: needs a sequence

It works on things with a length and indexes (lists, strings, tuples, ranges, and dicts since 3.8), but not on sets or generators.

```python
reversed({1, 2, 3})
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: 'set' object is not reversible
```
