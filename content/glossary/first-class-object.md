---
title: first-class object
summary: A value you can store, pass and return like any other. In Python, functions are first-class.
aliases: [first-class function, first-class functions, first-class]
related: [Higher-order functions, function]
status: draft
---
Something is **first-class** when you can do everything with it that you can do with a number: store it in a variable, put it in a list, pass it to a function, return it from one. In Python, functions and classes are first-class objects.

```python
def double(x):
    return x * 2

def triple(x):
    return x * 3

for f in [double, triple]:
    print(f.__name__, f(5))
```

```output
double 10
triple 15
```

This is what makes [[Decorators]], [[callback|callbacks]] and [[Higher-order functions]] possible.
