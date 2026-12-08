---
title: locals()
summary: Returns a dictionary of the local variables where it's called.
signature: locals()
related: [globals(), vars(), dir()]
status: draft
---
Inside a function, `locals()` returns a dict of that function's variables (including its parameters) at that moment.

```python
def make_tag(name, size):
    color = "green"
    return locals()

print(make_tag("div", 3))
```

```output
{'name': 'div', 'size': 3, 'color': 'green'}
```

At the top level of a module, `locals()` is the same as [[globals()]].

## Gotcha: inside a function it's a snapshot

Changing the dict doesn't change the actual variables. (Since Python 3.13 this is guaranteed: each call returns a fresh snapshot.)

```python
def f():
    x = 1
    locals()["x"] = 99
    return x

print(f())
```

```output
1
```

To change a variable, just assign to it. `locals()` is mostly for debugging and for tricks like `"{name} is {size}".format(**locals())`, which f-strings have largely replaced.
