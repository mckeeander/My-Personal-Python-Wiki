---
title: free variable
summary: A variable a function uses that belongs to an enclosing function. What closures keep.
aliases: [free variables]
related: [Closures, Scope]
status: draft
---
A **free variable** is one a function uses but didn't assign itself, and that comes from an enclosing function. Here `step` is free in `add`:

```python
def make_adder(step):
    def add(x):
        return x + step
    return add

add3 = make_adder(3)
print(add3(10))
print(add3.__code__.co_freevars)
```

```output
13
('step',)
```

The inner function keeps its free variables alive after the outer one returns. That's a [[Closures|closure]].
