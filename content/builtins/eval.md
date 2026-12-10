---
title: eval()
summary: Evaluates a string as a Python expression and returns its value.
signature: eval(source, /, globals=None, locals=None)
related: [exec(), compile(), input()]
status: draft
---
`eval()` takes a string containing a single Python **expression** (something that has a value), runs it, and returns the result.

```python
print(eval("2 + 3 * 4"))
x = 10
print(eval("x * 2"))
print(eval("[n ** 2 for n in range(4)]"))
```

```output
14
20
[0, 1, 4, 9]
```

It can't run statements like `x = 5` or `import os`. Use [[exec()]] for those.

```python
eval("x = 5")
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
  File "<string>", line 1
    x = 5
      ^
SyntaxError: invalid syntax
```

## Warning: never `eval()` text you didn't write

`eval()` runs *any* expression, including ones that delete files or leak data. Never pass it user input, file contents or anything from the internet. To turn text into Python values safely, use `ast.literal_eval()`, which only accepts literals like numbers, strings, lists and dicts.

```python
import ast
print(ast.literal_eval("[1, 'two', {'three': 3}]"))
```

```output
[1, 'two', {'three': 3}]
```
