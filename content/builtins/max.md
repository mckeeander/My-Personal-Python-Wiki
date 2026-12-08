---
title: max()
summary: Returns the largest item in an iterable, or the largest of several arguments.
signature: max(iterable, *, key=None, default)
related: [min(), sorted(), sum()]
status: draft
---
`max()` works two ways: give it one iterable, or give it several separate values.

```python
print(max([3, 9, 2]))
print(max(3, 9, 2))
print(max("banana"))
print(max(["pear", "apple", "fig"]))
```

```output
9
9
n
pear
```

Strings compare alphabetically (by character code), so `"pear"` is the "largest".

## key: what to compare by

`key` is a function applied to each item to decide the ranking. The item itself is returned, not the key.

```python
words = ["pear", "watermelon", "fig"]
print(max(words, key=len))

ages = {"Ana": 31, "Ben": 27, "Cal": 45}
print(max(ages, key=ages.get))
```

```output
watermelon
Cal
```

`max(ages, key=ages.get)` loops over the keys and compares their values: a neat way to find the key with the biggest value.

## Empty iterables

`max()` of nothing is an error, unless you give a `default`.

```python
print(max([], default=0))
print(max([]))
```

```output
0
Traceback (most recent call last):
  File "<string>", line 2, in <module>
ValueError: max() iterable argument is empty
```

If several items tie for largest, `max` returns the first one it saw.
