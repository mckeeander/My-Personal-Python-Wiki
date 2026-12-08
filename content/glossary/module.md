---
title: module
summary: A file of Python code that can be imported; its names become attributes of the module.
aliases: [modules]
related: [package, import, namespace]
status: draft
---
A **module** is a `.py` file (or a built-in equivalent). Importing it runs the file once and gives you a module object whose attributes are everything the file defined.

```python
import json
print(type(json).__name__)
print(json.dumps([1, "two"]))
print(__name__)
```

```output
module
[1, "two"]
__main__
```

Every module has a `__name__`. The file you run directly is named `"__main__"`, which is why scripts often end with:

```python
def main():
    print("running as a script")

if __name__ == "__main__":
    main()
```

```output
running as a script
```

That block runs when the file is executed, but not when it's imported by another file.
