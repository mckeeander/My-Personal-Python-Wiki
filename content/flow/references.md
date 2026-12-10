---
title: Mutability & references
summary: Variables are labels on objects. This is why changing a list through one name changes it for every name.
order: 09
aliases: [mutability, references, aliasing, copying]
related: [mutable, identity, shallow-copy, is, id()]
status: draft
---
This idea causes many confusing bugs, so it's worth learning early.

**A variable doesn't hold a value. It's a label attached to an object.** Assigning attaches another label. It never makes a copy.

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
print(a is b)
```

```output
[1, 2, 3, 4]
True
```

There's only **one** list here, with two names. When you change it through `b`, `a` sees the change too, because they are the same object.

## Mutable vs immutable

- **Mutable** objects can change in place: `list`, `dict`, `set`, and most classes you write.
- **Immutable** objects can't: `int`, `float`, `str`, `tuple`, `frozenset`, `bool`, `None`.

When an object is immutable, "changing" the variable makes a **new** object and moves the label to it:

```python
x = "hi"
y = x
x += "!"
print(x, y)
```

```output
hi! hi
```

## Copying when you mean to

```python
import copy
grid = [[0, 0], [0, 0]]
shallow = grid.copy()
deep = copy.deepcopy(grid)
grid[0][0] = 9
print(shallow)
print(deep)
```

```output
[[9, 0], [0, 0]]
[[0, 0], [0, 0]]
```

A [[shallow-copy]] (`list.copy()`, `list(x)`, `x[:]`) makes a new outer list but **shares** the inner lists. `copy.deepcopy` copies everything, all the way down.

## The grid trap

```python
board = [[0] * 3] * 3
board[0][0] = 1
print(board)

board = [[0] * 3 for _ in range(3)]
board[0][0] = 1
print(board)
```

```output
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

`* 3` repeats the **same** inner list three times. The comprehension makes three separate lists.

## Passing to functions

Arguments work the same way: the function gets another label on the same object. So a function **can** change a list you pass in. Assigning a new value to the parameter doesn't affect the caller:

```python
def modify(items):
    items.append("added")
    items = ["brand new"]

data = ["original"]
modify(data)
print(data)
```

```output
['original', 'added']
```

## `==` vs `is`

`==` asks "are the values equal?" `is` asks "is it the same object?" Use `is` only for `None` (and other single objects like `True`).
