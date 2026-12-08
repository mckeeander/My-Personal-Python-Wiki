---
title: Function arguments
summary: Positional, keyword, default, *args and **kwargs arguments, and the / and * markers.
order: 04
aliases: [args, kwargs, "*args", "**kwargs", default arguments, keyword arguments]
related: [Functions, parameter, argument, unpacking]
status: draft
---
A [[parameter]] is the name in the `def`; an [[argument]] is the value passed in the call. Python offers several ways to match them up.

## Positional and keyword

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

Keyword arguments make calls readable (`resize(width=800)` beats `resize(800)`) and the order no longer matters.

## Defaults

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

## The mutable default trap

A default is created **once**, when the function is defined, not on every call. A list default is shared between calls:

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

Use `None` as the default and create the list inside:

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

## *args and **kwargs

`*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict. The names are only convention; the stars do the work.

```python
def report(title, *args, **kwargs):
    print(title, args, kwargs)

report("scores", 9, 7, 8, unit="pts", best=True)
```

```output
scores (9, 7, 8) {'unit': 'pts', 'best': True}
```

## Unpacking into a call

Stars in a **call** do the reverse, spreading a list or dict into arguments:

```python
def point(x, y, z):
    return x + y + z

coords = [1, 2, 3]
named = {"x": 1, "y": 2, "z": 3}
print(point(*coords), point(**named))
```

```output
6 6
```

## Keyword-only and positional-only

A bare `*` makes every parameter after it keyword-only; a `/` makes those before it positional-only.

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

Keyword-only arguments force callers to write `timeout=2`, so nobody passes the wrong number in the wrong place.

## The full order

`def f(positional_only, /, normal, *args, keyword_only, **kwargs)`
