---
title: indentation
summary: The leading spaces that define blocks in Python, instead of braces.
aliases: [indent, indented]
related: [statement, IndentationError]
status: draft
---
Python uses **indentation** to show which lines belong to a block. Everything indented under an `if`, `for`, `def` or `class` line (which ends in `:`) is inside it; the block ends when the indentation goes back.

```python
for n in range(3):
    if n == 1:
        print("one")
    print("loop", n)
print("after")
```

```output
loop 0
one
loop 1
loop 2
after
```

The standard is **4 spaces** per level. Mixing tabs and spaces or misaligning lines causes `IndentationError` (or code that runs in the wrong block).

```python
exec("if True:\nprint('hi')")
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
  File "<string>", line 2
    print('hi')
    ^^^^^
IndentationError: expected an indented block after 'if' statement on line 1
```
