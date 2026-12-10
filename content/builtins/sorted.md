---
title: sorted()
summary: Returns a new sorted list from the items of any iterable.
signature: sorted(iterable, /, *, key=None, reverse=False)
related: [list, reversed(), min(), max()]
status: draft
---
`sorted()` takes any iterable and returns a **new list** in order. The original doesn't change.

```python
nums = [3, 1, 2]
print(sorted(nums))
print(nums)
print(sorted("python"))
print(sorted([3, 1, 2], reverse=True))
```

```output
[1, 2, 3]
[3, 1, 2]
['h', 'n', 'o', 'p', 't', 'y']
[3, 2, 1]
```

## `key`: sort by something else

`key` is a function that turns each item into the value to sort by.

```python
words = ["banana", "Fig", "apple"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=len))
```

```output
['Fig', 'apple', 'banana']
['apple', 'banana', 'Fig']
['Fig', 'apple', 'banana']
```

Plain sorting puts capitals first, because they have smaller character codes. `key=str.lower` ignores case.

## Sorting records

```python
people = [("Ana", 31), ("Ben", 27), ("Cal", 31)]
print(sorted(people, key=lambda p: p[1]))
print(sorted(people, key=lambda p: (-p[1], p[0])))
```

```output
[('Ben', 27), ('Ana', 31), ('Cal', 31)]
[('Ana', 31), ('Cal', 31), ('Ben', 27)]
```

Sorting is *stable*: items that tie keep their original order. A tuple key sorts by the first part, then the second. `-p[1]` sorts ages from oldest to youngest.

## `sorted()` vs `.sort()`

`list.sort()` sorts a list in place and returns `None`. `sorted()` works on any iterable and returns a new list.

## Gotcha: mixed types

```python
sorted([1, "2", 3])
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: '<' not supported between instances of 'str' and 'int'
```
