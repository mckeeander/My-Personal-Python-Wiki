---
title: package
summary: A folder of modules that can be imported together, like collections or json.
aliases: [packages]
related: [module, import]
status: draft
---
A **package** is a directory of modules, usually with an `__init__.py` file. Dotted imports reach inside it: `import os.path`, `from collections import abc`.

```python
import collections.abc
import email.mime.text
print(collections.abc.__name__)
print(email.__path__ is not None)
```

```output
collections.abc
True
```

The word is also used for anything you install with `pip` (a "distribution package"), such as `pandas` or `requests`. The Python Package Index, *PyPI*, hosts hundreds of thousands of them.
