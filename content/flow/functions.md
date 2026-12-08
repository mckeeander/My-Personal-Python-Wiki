---
title: Functions
summary: A named, reusable piece of code: define it once with def and call it as often as you like.
order: 03
aliases: [defining functions]
related: [def, return, function, Function arguments, Scope, lambda]
status: reviewed
---
```python
def area(width, height):
    """Return the area of a rectangle."""
    return width * height

print(area(3, 4))
print(area(10, 2))
```

```output
12
20
```

Functions let you name an idea (`area`), avoid copy-pasting, and test one small piece at a time.

The [[def]] line gives the function its name and lists its parameters, here `width` and `height`. [[Function arguments]] covers the different ways to pass values in, and [[Scope]] explains why variables created inside a function stay inside it.

## `return` vs `print`

[[return]] hands a value **back to the caller**, who can store it or use it. `print` only shows text. A function with no `return` gives back `None`:

```python
def shout(word):
    print(word.upper())

result = shout("hi")
print(result)
```

```output
HI
None
```

A good rule: functions that compute something should `return` it, and let the caller decide whether to print.

## `return` ends the function

```python
def sign(n):
    if n > 0:
        return "positive"
    if n < 0:
        return "negative"
    return "zero"

print(sign(-4), sign(0))
```

```output
negative zero
```

You can return several values at once; they come back as a tuple you can unpack:

```python
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([4, 9, 1])
print(low, high)
```

```output
1 9
```

## Functions are values

A function is an object like any other: you can store it in a variable, put it in a list, or pass it to another function. This is the idea behind [[Higher-order functions]] and [[Decorators]].

```python
def double(x):
    return x * 2

f = double
print(f(5), list(map(double, [1, 2, 3])))
```

```output
10 [2, 4, 6]
```

## Docstrings

The string right under `def` is the function's [[docstring]]: a short description of what it does. Python keeps it on the function as `__doc__`, `help(area)` shows it, and editors show it when you hover over the name.

```python
def area(width, height):
    """Return the area of a rectangle."""
    return width * height

print(area.__doc__)
help(area)
```

```output
Return the area of a rectangle.
Help on function area in module __main__:

area(width, height)
    Return the area of a rectangle.
```

A docstring is just a string, so it does nothing when the code runs. It's there for the people (including future you) who use the function.
