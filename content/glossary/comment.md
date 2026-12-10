---
title: comment
summary: Text after # that Python ignores. Notes for people reading the code.
aliases: [comments, "#"]
related: [docstring]
status: draft
---
A **comment** starts with `#` and runs to the end of the line. Python skips it.

```python
# Prices include tax.
total = 12.50  # in pounds
print(total)
```

```output
12.5
```

Use comments to explain *why* the code does something. The code itself already says *what* it does. To describe a function for its users, write a [[docstring]] instead.
