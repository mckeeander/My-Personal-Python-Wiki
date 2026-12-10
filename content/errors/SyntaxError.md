---
title: SyntaxError
summary: Raised when code isn't valid Python, before any of it runs.
parent: Exception
related: [IndentationError, TabError, keyword]
status: draft
---
Python reads the whole file first. If the grammar is broken anywhere, it stops with `SyntaxError` and **no line runs**, not even the lines above the mistake.

```python
print("this never prints")
if score > 10
    print("high")
```

```output
  File "<string>", line 2
    if score > 10
                 ^
SyntaxError: expected ':'
```

The caret `^` points to where Python noticed the problem. The real mistake is often just *before* it, or on the line above. For example, an unclosed bracket shows up on the next line.

## Common causes

| Message | Usual mistake |
|---|---|
| `expected ':'` | missing colon after `if`, `for`, `def`, `class` |
| `'(' was never closed` | unbalanced brackets |
| `invalid syntax. Maybe you meant '==' ...?` | `=` used in a comparison |
| `unterminated string literal` | missing closing quote |
| `cannot assign to literal` | something like `5 = x` |

## Catching it

The error happens while Python is *reading* code, so you can only catch it when compiling code from a string:

```python
try:
    compile("x = = 1", "<input>", "exec")
except SyntaxError as err:
    print(err.msg, "on line", err.lineno)
```

```output
invalid syntax on line 1
```
