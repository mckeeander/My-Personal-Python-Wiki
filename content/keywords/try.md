---
title: try
summary: Runs code that might fail, so except, else and finally blocks can handle what happens.
signature: try:
related: [except, else, finally, raise, with]
status: draft
---
`try` marks a block of code where you expect something might go wrong. It's followed by at least one [[except]] (to handle errors) or [[finally]] (to clean up), and optionally [[else]].

```python
text = "42"
try:
    number = int(text)
except ValueError:
    print("that's not a number")
else:
    print("got", number)
finally:
    print("done checking")
```

```output
got 42
done checking
```

## The order things run in

| Block | Runs when |
|---|---|
| `try` | always, until an exception happens |
| `except` | an exception of that type was raised |
| `else` | no exception was raised |
| `finally` | always, last of all |

## Keep `try` blocks small

Put only the line that might fail inside `try`. Then an `except ValueError` can't accidentally catch a different `ValueError` from somewhere unrelated.

## Asking forgiveness

Python style often prefers trying and handling the error (*EAFP*) over checking everything first.

```python
data = {"name": "Ana"}
try:
    print(data["age"])
except KeyError:
    print("no age given")
```

```output
no age given
```
