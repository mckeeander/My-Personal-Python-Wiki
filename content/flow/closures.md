---
title: Closures
summary: Inner functions that remember variables from the function that created them.
order: 06
aliases: [closure]
related: [Scope, nonlocal, Decorators, Functions]
status: draft
---
A function defined inside another can use the outer function's variables. If the inner function is **returned**, it keeps those variables alive, even after the outer function has finished. That inner function plus its remembered variables is a *closure*.

```python
def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5), triple(5))
```

```output
10 15
```

`double` and `triple` are the same code, but each remembers a different `factor`. That's why closures are useful: they're a lightweight way to make customised functions.

## Changing remembered state

To **assign** to a remembered variable, mark it [[nonlocal]]:

```python
def make_counter():
    count = 0
    def counter():
        nonlocal count
        count += 1
        return count
    return counter

c = make_counter()
print(c(), c(), c())
```

```output
1 2 3
```

## The late-binding gotcha

Closures remember the **variable**, not its value at the time. Functions created in a loop all see the loop variable's final value:

```python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])

fixed = [lambda i=i: i for i in range(3)]
print([f() for f in fixed])
```

```output
[2, 2, 2]
[0, 1, 2]
```

The fix uses a default argument, which **is** evaluated at creation time.

## Peeking inside

```python
def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply

double = make_multiplier(2)
print(double.__closure__[0].cell_contents)
```

```output
2
```
