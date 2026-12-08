---
title: NameError
summary: Raised when you use a name that hasn't been defined (yet), often a typo.
parent: Exception
related: [scope, UnboundLocalError, variable]
status: draft
---
Python couldn't find the name anywhere in the current scope, the module, or the built-ins.

```python
total = 10
print(totl)
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
NameError: name 'totl' is not defined. Did you mean: 'total'?
```

## Common causes

- A typo, or wrong capitalisation (`print` vs `Print`).
- Using a variable before the line that assigns it runs.
- A variable defined inside a function, used outside it (see [[scope]]).
- Forgetting an import: `math.pi` without `import math`.
- Forgetting quotes: `print(hello)` instead of `print("hello")`.

```python
def setup():
    config = {"debug": True}

setup()
print(config)
```

```output
Traceback (most recent call last):
  File "<string>", line 5, in <module>
NameError: name 'config' is not defined
```

`config` only existed inside `setup`. Return it instead: `config = setup()`.
