---
title: *args and **kwargs
summary: Let a function take any number of arguments, and pass a list or dict in as arguments.
order: 06b
aliases: [args, kwargs, "*args", "**kwargs", variable arguments]
status: draft
---
Most functions take a fixed set of arguments, as in [[Function arguments]]. Sometimes you can't know how many there will be. [[print()]] takes any number of things to print, and a [[decorator]]'s wrapper has to accept whatever the wrapped function accepts. A star in front of a parameter handles this.

## `*args`: any number of positional arguments

A parameter with one `*` collects every **extra positional argument** into a [[tuple]]. Here `add` works with two numbers or twenty:

```python
def add(*numbers):
    print(numbers)
    return sum(numbers)

print(add(1, 2))
print(add(5, 10, 15, 20))
```

```output
(1, 2)
3
(5, 10, 15, 20)
50
```

You can still put ordinary parameters in front. They are filled first, and the star collects whatever is left:

```python
def shout(greeting, *names):
    for name in names:
        print(f"{greeting.upper()}, {name}!")

shout("hi", "Ana", "Ben")
```

```output
HI, Ana!
HI, Ben!
```

## `**kwargs`: any number of keyword arguments

A parameter with two stars collects every **extra keyword argument** into a [[dict]]. The argument names become the keys:

```python
def describe(name, **details):
    print(name, details)

describe("Ana", age=30, city="Lisbon")
```

```output
Ana {'age': 30, 'city': 'Lisbon'}
```

## Why the names `args` and `kwargs`?

The names are only a convention: `args` for "arguments" and `kwargs` for "keyword arguments". The stars do the work, so `*numbers` and `**details` above work the same way. Use a descriptive name when there is one. Use `*args, **kwargs` when the function only passes everything along, like a decorator's wrapper:

```python
def report(title, *args, **kwargs):
    print(title, args, kwargs)

report("scores", 9, 7, 8, unit="pts")
```

```output
scores (9, 7, 8) {'unit': 'pts'}
```

## Stars in a call do the reverse

In a `def`, a star **collects** arguments. In a call, a star **spreads** them out: `*` turns a list (or any [[iterable]]) into separate positional arguments, and `**` turns a dict into keyword arguments.

```python
def point(x, y, z):
    return f"x={x} y={y} z={z}"

coords = [1, 2, 3]
named = {"x": 1, "y": 2, "z": 3}
print(point(*coords))
print(point(**named))
```

```output
x=1 y=2 z=3
x=1 y=2 z=3
```

This is the same [[unpacking]] that works in list and dict literals. [[operators/sequence|Sequence operators]] covers it in more detail.

## Where they go in the order

`*args` goes after the ordinary parameters, and `**kwargs` goes last. A parameter written after `*args` can only be passed by keyword (see [[Function arguments]] for keyword-only parameters):

`def f(a, b, *args, option=False, **kwargs)`
