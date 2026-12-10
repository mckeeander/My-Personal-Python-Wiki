---
title: statement
summary: A complete instruction, like an assignment, an if block or an import.
aliases: [statements]
related: [expression, keyword]
status: draft
---
A **statement** is one complete instruction for Python. Assignments (`x = 5`), `if`, `for`, `while`, `def`, `class`, `import`, `return` and `pass` are all statements.

Statements *do* something. They don't have a value. That's why you can't write `print(x = 5)` or `y = (if x: 1)`.

An expression on its own line is also a statement (an *expression statement*), like `print("hi")`. The call is an expression, and its result is thrown away.

Since 3.8, the *walrus operator* `:=` lets you assign inside an expression:

```python
if (n := len("hello")) > 3:
    print(n)
```

```output
5
```
