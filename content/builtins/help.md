---
title: help()
summary: Shows the built-in documentation for an object, module or keyword.
signature: help(request)
related: [dir(), print(), type()]
status: draft
---
`help()` prints the documentation for whatever you give it: a function, a class, a module, a method, or even a keyword as a string. It's most useful in the interactive Python prompt (the `>>>` shell).

```python norun
help(len)
help(str.split)
help("for")
```

`help(len)` prints something like this:

```text
Help on built-in function len in module builtins:

len(obj, /)
    Return the number of items in a container.
```

Calling `help()` with no argument starts an interactive help browser; type `quit` to leave.

## Where the text comes from

`help()` shows an object's *docstring*: the string written as the first line inside a function or class. Your own functions get help pages too.

```python
def area(width, height):
    """Return the area of a rectangle."""
    return width * height

print(area.__doc__)
```

```output
Return the area of a rectangle.
```

> **Note:** the first example is `norun` because `help()` may open a pager and wait for keys. Pair it with [[dir()]]: `dir()` shows what's there, `help()` explains it.
