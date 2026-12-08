---
title: Function arguments
summary: How the values in a call get matched to a function's parameters: by position, by name, or from a default.
order: 04
aliases: [default arguments, keyword arguments, positional arguments, keyword-only, positional-only]
related: [Functions, parameter, argument, unpacking]
status: reviewed
---
When you call one of your [[Functions]], Python has to match each value in the call to a name in the `def`. A [[parameter]] is the name in the `def`; an [[argument]] is the value passed in the call. There are several ways to match them up.

## Positional and keyword

There are two ways to pass an argument. A **positional** argument is matched by its place: the first value goes to the first parameter, the second to the second. A **keyword** argument names the parameter it's for, written `name=value`, so its place doesn't matter. Here `greet` is called both ways:

```python
def greet(name, greeting):
    return f"{greeting}, {name}!"

print(greet("Ana", "Hello"))
print(greet(greeting="Hi", name="Ben"))
```

```output
Hello, Ana!
Hi, Ben!
```

Both calls work. Keyword arguments make calls easier to read (`resize(width=800)` says more than `resize(800)`), and you can't mix up the order.

## Defaults

A parameter can have a **default value**, written `name=value` in the `def`. If the call leaves that argument out, the default is used:

```python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Ana"))
print(greet("Ana", "Welcome"))
```

```output
Hello, Ana!
Welcome, Ana!
```

Parameters with defaults have to come after the ones without, so Python can tell which values are which.

## Defaults are created once

A default value is created **once**, when the function is defined, not fresh on every call. For a number or a string that never matters, because they can't be changed. But a list default is one list, shared by every call, and changes to it pile up:

```python
def add_item(item, basket=[]):
    basket.append(item)
    return basket

print(add_item("egg"))
print(add_item("milk"))
```

```output
['egg']
['egg', 'milk']
```

So whenever the default would be something you **change inside the function**, like a list, dict or set you append or add to, use `None` as the default and create a new one inside. Each call that leaves the argument out then gets its own empty list:

```python
def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print(add_item("egg"), add_item("milk"))
```

```output
['egg'] ['milk']
```

Defaults that can't be changed (numbers, strings, `True`/`False`, `None`, tuples) are always safe to use directly.

## Keyword-only and positional-only

You can also decide **how** each argument may be passed. A bare `*` in the parameter list makes every parameter after it **keyword-only**; a `/` makes every parameter before it **positional-only**. Here `host` must be positional, `port` can be either, and `timeout` must be named:

```python
def connect(host, /, port=80, *, timeout=5):
    return f"{host}:{port} (timeout {timeout})"

print(connect("example.com", 8080, timeout=2))
connect("example.com", 8080, 2)
```

```output
example.com:8080 (timeout 2)
Traceback (most recent call last):
  File "<string>", line 5, in <module>
TypeError: connect() takes from 1 to 2 positional arguments but 3 were given
```

The second call fails because `2` would have to land in `timeout`, and `timeout` only accepts a keyword. Keyword-only parameters force callers to write `timeout=2`, so nobody passes a number into the wrong slot by accident. Positional-only is rarer: it's for parameters whose name means nothing to the caller, like the one value [[len()]] takes, which you'd never write as a keyword anyway.

## The full order

Put together, parameters go in this order:

`def f(positional_only, /, normal, *, keyword_only)`

A function that takes any number of arguments puts `*args` where the bare `*` is and `**kwargs` at the very end; that's covered in [[*args and **kwargs]].
