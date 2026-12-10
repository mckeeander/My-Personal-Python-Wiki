---
title: next()
summary: Gets the next item from an iterator, or a default when it runs out.
signature: next(iterator, default)
related: [iter(), anext(), for, StopIteration]
status: draft
---
`next()` asks an iterator for its next item. When there are none left, it raises `StopIteration`, unless you give a default.

```python
it = iter([10, 20])
print(next(it))
print(next(it))
print(next(it, "empty"))
print(next(it))
```

```output
10
20
empty
Traceback (most recent call last):
  File "<string>", line 5, in <module>
StopIteration
```

## Finding the first match

`next()` with a generator expression gets the first item that passes a test, and stops searching there.

```python
nums = [3, 8, 5, 12, 7]
first_even = next((n for n in nums if n % 2 == 0), None)
print(first_even)
print(next((n for n in nums if n > 100), None))
```

```output
8
None
```

## Gotcha: lists aren't iterators

`next()` needs an iterator. For a list, wrap it in [[iter()]] first.

```python
next([1, 2])
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: 'list' object is not an iterator
```
