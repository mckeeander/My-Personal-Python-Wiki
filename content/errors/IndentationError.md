---
title: IndentationError
summary: A SyntaxError caused by indentation that's missing, unexpected or inconsistent.
parent: SyntaxError
related: [SyntaxError, TabError, pass]
status: draft
---
Python uses indentation to know which lines belong to a block. If it's wrong, the file won't run.

```python
def greet():
print("hi")
```

```output
  File "<string>", line 2
    print("hi")
    ^^^^^
IndentationError: expected an indented block after function definition on line 1
```

## The three versions

- **expected an indented block**: a line ending in `:` needs at least one indented line after it. For an empty block, use [[pass]].
- **unexpected indent**: a line is indented when it shouldn't be.
- **unindent does not match any outer indentation level**: a line goes back to a column that no block started at, like 4 spaces and then 2.

Use 4 spaces per level and let your editor insert them when you press Tab.
