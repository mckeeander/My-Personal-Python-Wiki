---
title: variable
summary: A name that refers to an object. Assignment (=) makes the name point at a value.
aliases: [variables]
related: [object, scope, identity, namespace]
status: draft
---
A **variable** in Python is a name attached to an object. `x = 5` makes the name `x` refer to the object `5`. It's like a label on a box, not the box itself.

```python
a = [1, 2]
b = a
b.append(3)
print(a)

a = "something else"
print(b)
```

```output
[1, 2, 3]
[1, 2, 3]
```

`b = a` stuck a second label on the same list, so changing it through `b` shows up through `a`. Reassigning `a` later just moved the `a` label; the list still has the `b` label.

Variables have no fixed type: the same name can refer to an int now and a string later. Names are case-sensitive, can't start with a digit, and by convention use `snake_case`.
