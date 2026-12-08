---
title: globals()
summary: Returns the dictionary of all names defined at the top level of the current module.
signature: globals()
related: [locals(), vars(), dir(), exec()]
status: draft
---
Every module keeps its top-level variables, functions and imports in a dictionary. `globals()` gives you that dictionary itself, so changes to it really change the module's variables.

```python
x = 10
def greet():
    pass

g = globals()
print(g["x"])
print("greet" in g)
print(type(g).__name__)
```

```output
10
True
dict
```

## It's the real thing, not a copy

```python
globals()["made_up"] = "surprise"
print(made_up)
```

```output
surprise
```

That works, but it's hard to read. Code that creates variables this way is almost always clearer with an ordinary dict.

## `globals()` vs `locals()`

Inside a function, `globals()` still shows the *module's* names, not the function's. For the function's own variables, see [[locals()]]. To *assign* to a global variable from inside a function, use the `global` keyword rather than `globals()`.
