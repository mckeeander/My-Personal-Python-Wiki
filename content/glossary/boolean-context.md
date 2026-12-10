---
title: boolean context
summary: A place where Python needs a true/false answer, like an if condition.
aliases: []
related: [truthy, bool(), Conditionals]
status: draft
---
A **boolean context** is anywhere Python needs to decide true or false: the condition of `if` and `while`, the operands of `and`, `or` and `not`, and the result of [[bool()]]. Any value can go there. Python decides using its [[truthy|truthiness]] rules.

```python
for value in [0, "", [], "hi", [0]]:
    print(repr(value), "->", bool(value))
```

```output
0 -> False
'' -> False
[] -> False
'hi' -> True
[0] -> True
```
