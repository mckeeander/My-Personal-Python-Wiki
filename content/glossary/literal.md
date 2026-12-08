---
title: literal
summary: A value written directly in code, like 42, "hi", [1, 2] or True.
aliases: [literals]
related: [expression, int, str]
status: draft
---
A **literal** is a value spelled out in the source code itself, rather than computed.

| Kind | Literals |
|---|---|
| numbers | `42`, `3.14`, `1e6`, `0xff`, `2j` |
| text | `"hi"`, `'hi'`, `"""multi-line"""`, `f"{x}"` |
| bytes | `b"data"` |
| booleans & None | `True`, `False`, `None` |
| containers | `[1, 2]`, `(1, 2)`, `{"a": 1}`, `{1, 2}` |

```python
import ast
print(ast.literal_eval("{'nums': [1, 2.5], 'ok': True}"))
```

```output
{'nums': [1, 2.5], 'ok': True}
```

`ast.literal_eval` safely turns text containing only literals into Python values.
