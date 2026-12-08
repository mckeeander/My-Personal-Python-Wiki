---
title: TabError
summary: An IndentationError caused by mixing tabs and spaces in a confusing way.
parent: IndentationError
related: [IndentationError, SyntaxError]
status: draft
---
A tab and four spaces can look identical on screen but mean different things to Python. If a block mixes them so that the meaning depends on how wide a tab is, Python refuses to guess.

```python
code = "if True:\n        x = 1\n\ty = 2\n"
try:
    compile(code, "<demo>", "exec")
except TabError as err:
    print(type(err).__name__, "-", err.msg)
```

```output
TabError - inconsistent use of tabs and spaces in indentation
```

(The example builds the code as a string, because a real tab is invisible on the page.) Fix it by turning on "convert tabs to spaces" in your editor and re-indenting the file.
