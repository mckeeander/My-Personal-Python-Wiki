---
title: list
summary: An ordered, changeable sequence of items, written with square brackets.
signature: list(iterable=())
aliases: [lists]
related: [tuple, len(), for, IndexError]
order: 01
status: draft
---
A list holds items in order. You can add, remove and replace items after it's made, which makes it mutable. Items can be any type, mixed freely.

```python
nums = [3, 1, 2]
nums.append(5)
nums[0] = 10
print(nums)
print(nums[1], nums[-1])
```

```output
[10, 1, 2, 5]
1 5
```

Negative indexes count from the end: `-1` is the last item.

## Slicing

`list[start:stop:step]` makes a **new** list. `stop` is not included.

```python
letters = ["a", "b", "c", "d", "e"]
print(letters[1:3])
print(letters[::2])
print(letters[::-1])
```

```output
['b', 'c']
['a', 'c', 'e']
['e', 'd', 'c', 'b', 'a']
```

## Common methods

| Method | What it does | Returns |
|---|---|---|
| `append(x)` | add `x` to the end | `None` |
| `extend(iterable)` | add every item from another iterable | `None` |
| `insert(i, x)` | put `x` at position `i` | `None` |
| `pop(i=-1)` | remove and return the item at `i` | the item |
| `remove(x)` | remove the first item equal to `x` | `None` |
| `sort()` | sort in place | `None` |
| `index(x)` | position of the first `x` | `int` |
| `count(x)` | how many times `x` appears | `int` |

## Gotcha: methods that change the list return None

`sort()`, `append()` and friends change the list itself and return `None`. Assigning their result is a very common bug. Use [[sorted()]] when you want a new sorted list.

```python
nums = [3, 1, 2]
result = nums.sort()
print(result)
print(nums)
```

```output
None
[1, 2, 3]
```

## Gotcha: two names, one list

Assigning a list to another name doesn't copy it. Both names point at the same list.

```python
a = [1, 2]
b = a
b.append(3)
print(a)
c = a.copy()
c.append(4)
print(a, c)
```

```output
[1, 2, 3]
[1, 2, 3] [1, 2, 3, 4]
```
