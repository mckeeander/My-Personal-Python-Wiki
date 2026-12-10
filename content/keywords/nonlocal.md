---
title: nonlocal
summary: Lets an inner function assign to a variable of the enclosing function.
signature: nonlocal name
since: 3.0
related: [global, def, lambda]
status: draft
---
When one function is defined inside another, the inner one can *read* the outer one's variables. Assigning to them would create a new local instead. `nonlocal` says that assigning to this name means the enclosing function's variable.

```python
def make_counter():
    count = 0
    def increment():
        nonlocal count
        count += 1
        return count
    return increment

counter = make_counter()
print(counter())
print(counter())
print(counter())
```

```output
1
2
3
```

`count` stays alive inside `increment` even after `make_counter` has finished. This is called a *closure*.

## Without it

```python
def outer():
    total = 0
    def add():
        total += 1
    add()

outer()
```

```output
Traceback (most recent call last):
  File "<string>", line 7, in <module>
  File "<string>", line 6, in outer
  File "<string>", line 5, in add
UnboundLocalError: cannot access local variable 'total' where it is not associated with a value
```

## `global` vs `nonlocal`

| Keyword | Refers to a variable in... |
|---|---|
| `global` | the module's top level |
| `nonlocal` | the nearest enclosing function |

You don't need either one just to *read* an outer variable, or to change a mutable object in place (like `items.append(x)`).
