---
title: slice()
summary: Makes a slice object, the thing behind start:stop:step, so you can store and reuse it.
signature: slice(start, stop, step=None)
related: [range(), list, str()]
status: draft
---
When you write `items[1:5:2]`, Python builds a `slice(1, 5, 2)` behind the scenes. Calling `slice()` yourself lets you give a slice a name and reuse it.

```python
letters = "abcdefgh"
every_other = slice(None, None, 2)
middle = slice(2, 6)
print(letters[every_other])
print(letters[middle])
print(letters[2:6] == letters[slice(2, 6)])
```

```output
aceg
cdef
True
```

`None` means "the default": the start, the end, or a step of 1.

## Naming fixed-width fields

Slices make code that picks apart fixed-format text much easier to read.

```python
record = "20261208ANA   031"
DATE, NAME, AGE = slice(0, 8), slice(8, 14), slice(14, 17)
print(record[DATE], record[NAME].strip(), int(record[AGE]))
```

```output
20261208 ANA 31
```

## Inspecting a slice

```python
s = slice(1, 10, 3)
print(s.start, s.stop, s.step)
print(s.indices(5))
```

```output
1 10 3
(1, 5, 3)
```

`.indices(length)` shows the actual start, stop and step a slice would use on a sequence of that length.
