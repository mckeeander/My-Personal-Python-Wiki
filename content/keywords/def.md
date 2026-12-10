---
title: def
summary: Defines a function: a named, reusable block of code that can take arguments and return a value.
signature: def name(parameters):
related: [return, lambda, class, yield]
status: draft
---
`def` creates a function. The names in brackets are *parameters*. The values you pass when you call it are *arguments*. [[return]] sends a result back.

```python
def area(width, height):
    return width * height

print(area(3, 4))
print(area(height=2, width=5))
```

```output
12
10
```

Arguments can be passed by position or by name (keyword arguments).

## Default values

```python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Ana"))
print(greet("Ben", "Hi"))
```

```output
Hello, Ana!
Hi, Ben!
```

## Any number of arguments

`*args` collects extra positional arguments into a tuple, and `**kwargs` collects extra keyword arguments into a dict.

```python
def report(*args, **kwargs):
    print(args)
    print(kwargs)

report(1, 2, colour="green")
```

```output
(1, 2)
{'colour': 'green'}
```

## Functions are values

A function is an object like any other. You can store it in a variable, put it in a list, or pass it to another function.

```python
def shout(text):
    return text.upper()

action = shout
print(action("hi"))
print(list(map(shout, ["a", "b"])))
```

```output
HI
['A', 'B']
```

## Gotcha: no `return` means `None`

A function without `return` (or with a bare `return`) gives back `None`.

```python
def add(a, b):
    a + b

print(add(1, 2))
```

```output
None
```

## Gotcha: mutable defaults

Default values are created **once**, when `def` runs, not on each call. So a list default is shared between calls. Use `None` instead (see [[None]]).
