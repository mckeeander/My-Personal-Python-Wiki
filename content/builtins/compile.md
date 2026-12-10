---
title: compile()
summary: Turns a string of Python source into a code object that exec() or eval() can run.
signature: compile(source, filename, mode, flags=0, dont_inherit=False, optimize=-1)
related: [exec(), eval()]
status: draft
---
Before Python runs any code, it compiles the text into a *code object* (bytecode). `compile()` lets you do that step yourself. You can run the result later with [[exec()]] or [[eval()]], as many times as you like.

`mode` says what kind of source it is:

| Mode | Source is | Run it with |
|---|---|---|
| `"exec"` | any number of statements | `exec()` |
| `"eval"` | a single expression | `eval()` |
| `"single"` | one interactive statement | `exec()` |

```python
code = compile("total = a + b\nprint(total)", "<my code>", "exec")
exec(code, {"a": 2, "b": 3})

expr = compile("x * x", "<expr>", "eval")
for x in range(1, 4):
    print(eval(expr, {"x": x}))
```

```output
5
1
4
9
```

`filename` is only used in error messages. That's why made-up names like `"<my code>"` are normal.

## Checking syntax without running

`compile()` raises `SyntaxError` if the code isn't valid Python, without running anything.

```python
try:
    compile("print('hi'", "<test>", "exec")
except SyntaxError as err:
    print("bad syntax:", err.msg)
```

```output
bad syntax: '(' was never closed
```

Most programs never need `compile()`. It's used by tools that work on code, like linters, notebooks and template engines.
