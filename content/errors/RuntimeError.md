---
title: RuntimeError
summary: A general error for problems that don't fit any other category.
parent: Exception
related: [NotImplementedError, RecursionError, Exception]
status: draft
---
`RuntimeError` is the catch-all built-in error. Python raises it for various "you can't do that right now" situations. The most common one is changing a dict or set's size while looping over it.

```python
scores = {"Ana": 9, "Ben": 4, "Cal": 7}
for name in scores:
    if scores[name] < 5:
        del scores[name]
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
RuntimeError: dictionary changed size during iteration
```

Loop over a copy instead, or build a new dict:

```python
scores = {"Ana": 9, "Ben": 4, "Cal": 7}
for name in list(scores):
    if scores[name] < 5:
        del scores[name]
print(scores)
print({k: v for k, v in {"x": 1, "y": 9}.items() if v >= 5})
```

```output
{'Ana': 9, 'Cal': 7}
{'y': 9}
```

When you raise errors in your own code, use a more specific type (or your own class) instead of `RuntimeError`.
