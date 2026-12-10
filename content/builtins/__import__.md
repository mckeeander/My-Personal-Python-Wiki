---
title: __import__()
summary: The function the import statement calls behind the scenes. Use importlib instead.
signature: __import__(name, globals=None, locals=None, fromlist=(), level=0)
aliases: [import function]
related: [globals(), help()]
status: draft
---
Every `import` statement ends up calling `__import__()`. You can call it yourself with a module name as a string. It behaves oddly with dotted names, though, so the documentation recommends `importlib.import_module()` instead.

```python
math = __import__("math")
print(math.sqrt(16))

import importlib
json = importlib.import_module("json")
print(json.dumps({"ok": True}))
```

```output
4.0
{"ok": true}
```

## The dotted-name surprise

For a name like `"os.path"`, `__import__` returns the **top** package (`os`), not `os.path`. `import_module` returns what you asked for.

```python
import importlib
print(__import__("os.path").__name__)
print(importlib.import_module("os.path").__name__ in ("posixpath", "ntpath"))
```

```output
os
True
```

(`os.path` is really a module called `posixpath` on Linux and Mac, or `ntpath` on Windows.)

## When would you import by name?

Use it for plugins and optional features, where you load a module whose name comes from a settings file. For everything else, a normal `import` statement is clearer.
