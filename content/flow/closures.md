---
title: Closures
summary: An inner function that remembers variables from the function that made it.
order: 06
aliases: [closure]
related: [Scope, nonlocal, Decorators, Functions]
status: draft
---
A function defined inside another function can use the outer function's variables. When the outer function **returns** the inner one, those variables stay alive after the outer function has finished. The inner function together with its remembered variables is called a *closure*.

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

`double` and `triple` run the same code, but each one remembers a different `factor`. This is what closures are for: making several versions of a function without writing each one out.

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

A closure remembers the **variable**, not the value it had at the time. Functions made in a loop all see the loop variable's last value:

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

The fix is a default argument. Default values are worked out when the function is made, so each function keeps its own `i`.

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
