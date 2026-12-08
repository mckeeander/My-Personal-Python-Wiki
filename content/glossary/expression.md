---
title: expression
summary: A piece of code that produces a value, like 2 + 3, len(x) or "a" * 3.
aliases: [expressions]
related: [statement, literal, eval()]
status: draft
---
An **expression** is anything that evaluates to a value. It can be as simple as a number or as complex as a function call inside a comprehension.

```python
print(2 + 3)
print(len("hello") * 2)
print("big" if 10 > 5 else "small")
```

```output
5
10
big
```

`2 + 3`, `len("hello") * 2` and the conditional are all expressions. Anywhere Python expects a value, you can put an expression. The contrast is a [[statement]], which does something but isn't a value (like `if`, `for` or `import`).
