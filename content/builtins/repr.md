---
title: repr()
summary: Returns an unambiguous, developer-facing text version of an object, often valid Python.
signature: repr(object)
related: [str(), ascii(), print(), format()]
status: draft
---
Python has two ways to turn an object into text. [[str()]] is the readable version for users. `repr()` is the exact version for programmers. For strings, the difference is the quotes and escapes.

```python
text = "hi\nthere"
print(str(text))
print(repr(text))
print(repr(42), repr([1, "a"]))
```

```output
hi
there
'hi\nthere'
42 [1, 'a']
```

`repr` shows you *exactly* what's in a string, including hidden characters like newlines, tabs and trailing spaces. That makes it useful for debugging.

```python
print(repr("name "))
print(f"{'name '!r}")
```

```output
'name '
'name '
```

`!r` inside an f-string calls `repr()`.

## Your own classes

Define `__repr__` to control what your objects look like when they're printed in a list or the shell. The convention is to make it look like the code that would recreate the object.

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __repr__(self):
        return f"Point({self.x}, {self.y})"

print([Point(1, 2), Point(3, 4)])
```

```output
[Point(1, 2), Point(3, 4)]
```

Without `__repr__`, you'd see something like `<__main__.Point object at 0x...>`.
