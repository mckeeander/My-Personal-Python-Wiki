---
title: TypeError
summary: Raised when a value is the wrong type for an operation, or a function gets the wrong arguments.
parent: Exception
related: [ValueError, type(), isinstance(), duck typing]
status: draft
---
`TypeError` means this kind of value can't do that. It's probably the error you'll see most while learning.

```python
age = 30
print("Age: " + age)
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: can only concatenate str (not "int") to str
```

To fix it, convert the value: `"Age: " + str(age)`, or better, `f"Age: {age}"`.

## Common versions

Each `lambda` wraps a mistake so the loop can try them one by one.

```python
def add(a, b):
    return a + b

attempts = [
    lambda: len(5),
    lambda: None[0],
    lambda: {[1, 2]: "x"},
    lambda: add(1),
    lambda: "abc"(),
]
for go in attempts:
    try:
        go()
    except TypeError as err:
        print(err)
```

```output
object of type 'int' has no len()
'NoneType' object is not subscriptable
unhashable type: 'list'
add() missing 1 required positional argument: 'b'
'str' object is not callable
```

- **not subscriptable** on `NoneType` usually means a function returned `None` (for example, you used the result of `list.sort()`).
- **not callable** often means you named a variable `str` or `list`, which hides the built-in.

## `TypeError` vs `ValueError`

Wrong **kind** of value → `TypeError` (`int([1])`). Right kind, bad **content** → [[ValueError]] (`int("abc")`).
