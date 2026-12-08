---
title: Mutability & references
summary: Variables are labels pointing at objects. Why changing a list "through" another name changes it everywhere.
order: 09
aliases: [mutability, references, aliasing, copying]
related: [mutable, identity, shallow-copy, is, id()]
status: draft
---
This is one of the most important ideas in Python, and the source of many confusing bugs.

**A variable doesn't contain a value. It's a label attached to an object.** Assignment attaches another label; it never copies.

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

There's only **one** list here, with two names. Changing it through `b` changes what `a` sees, because it's the same object.

## Mutable vs immutable

- **Mutable** objects can change in place: `list`, `dict`, `set`, most of your own classes.
- **Immutable** objects can't: `int`, `float`, `str`, `tuple`, `frozenset`, `bool`, `None`.

With immutable objects, "changing" a variable really makes a **new** object and moves the label:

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

A [[shallow-copy]] (`list.copy()`, `list(x)`, `x[:]`) makes a new outer list but **shares** the inner ones. `copy.deepcopy` copies all the way down.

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

`* 3` repeats the **same** inner list three times. The comprehension builds three separate lists.

## Passing to functions

Arguments are passed the same way: the function gets another label on the same object. So a function **can** change a list you pass in, but reassigning the parameter doesn't affect the caller:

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

`==` asks "equal values?"; `is` asks "the same object?". Use `is` only for `None` (and other single objects like `True`).
