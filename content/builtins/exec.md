---
title: exec()
summary: Runs a string (or code object) as Python statements. Returns None.
signature: exec(source, /, globals=None, locals=None, *, closure=None)
related: [eval(), compile(), globals()]
status: draft
---
`exec()` is like [[eval()]], but it runs any amount of Python code, statements included. It always returns `None`. Anything the code creates ends up in the namespace it ran in.

```python
code = """
total = 0
for n in range(5):
    total += n
print("total is", total)
"""
exec(code)
```

```output
total is 10
```

## Giving it its own namespace

Pass a dict as `globals` to keep the code's variables separate from yours. You can read them back from the dict afterwards.

```python
space = {}
exec("a = 6\nb = a * 7", space)
print(space["b"])
print("a" in globals())
```

```output
42
False
```

## Warning

Like `eval()`, `exec()` runs anything. Never use it on text from users, files or the network. If you're building code as strings, there's almost always a cleaner way: a dict, a function, or [[getattr()]].
