---
title: dir()
summary: Lists the names (attributes and methods) available on an object, or in the current scope.
signature: dir(object)
related: [vars(), help(), getattr(), globals()]
status: draft
---
`dir()` answers "what can I do with this?". Give it an object and it returns a sorted list of attribute and method names. It's one of the best tools for exploring something unfamiliar.

```python
methods = [name for name in dir("") if name.startswith("is")]
print(methods)
```

```output
['isalnum', 'isalpha', 'isascii', 'isdecimal', 'isdigit', 'isidentifier', 'islower', 'isnumeric', 'isprintable', 'isspace', 'istitle', 'isupper']
```

The full list for a string also includes many names with double underscores like `__len__`. Those are *dunder* methods that power Python's syntax; filtering them out is common.

```python
public = [n for n in dir([]) if not n.startswith("_")]
print(public)
```

```output
['append', 'clear', 'copy', 'count', 'extend', 'index', 'insert', 'pop', 'remove', 'reverse', 'sort']
```

## With no argument

`dir()` alone lists the names defined where you call it.

```python
def f():
    a = 1
    b = 2
    return dir()

print(f())
```

```output
['a', 'b']
```

Pair it with [[help()]]: `dir()` tells you a method exists, `help()` tells you what it does.
