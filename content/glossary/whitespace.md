---
title: whitespace
summary: Spaces, tabs and newlines. In Python, leading whitespace is part of the syntax.
aliases: [white space, blank space]
related: [indentation, str.strip()]
status: draft
---
**Whitespace** is any blank character: spaces, tabs and newlines. In most places Python ignores extra whitespace, but the spaces at the *start* of a line are its [[indentation]], which decides which block a line belongs to.

`str.split()` with no argument splits on any whitespace, and `str.strip()` removes it from both ends:

```python
print("  two   words \n".split())
```

```output
['two', 'words']
```
