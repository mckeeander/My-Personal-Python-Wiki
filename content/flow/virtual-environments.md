---
title: Virtual environments & pip
summary: Installing packages with pip, and keeping each project's packages separate with venv.
order: 30
aliases: [Virtual environments, venv, pip, requirements.txt, uv]
related: [Modules & imports, ModuleNotFoundError, package]
status: draft
---
**pip** installs packages from PyPI (the Python Package Index), like `requests` or `pandas`. A **virtual environment** is a private folder of packages for one project, so projects can't break each other by needing different versions.

## The everyday routine

```text
$ cd my-project
$ python3 -m venv .venv            # create it, once per project
$ source .venv/bin/activate        # Mac/Linux
> .venv\Scripts\activate           # Windows
(.venv) $ pip install requests     # installs only into this project
(.venv) $ pip freeze > requirements.txt
(.venv) $ deactivate
```

While active, `python` and `pip` refer to the project's copies, and your prompt shows `(.venv)`.

Someone else (or you, on another computer) recreates it with:

```text
$ python3 -m venv .venv
$ source .venv/bin/activate
(.venv) $ pip install -r requirements.txt
```

Add `.venv/` to `.gitignore`; commit `requirements.txt` instead.

## Which Python am I using?

The most common cause of [[ModuleNotFoundError]] is installing a package into one Python and running another. Check:

```python
import sys
print(sys.prefix != sys.base_prefix)
```

```output
False
```

`True` means you're inside a virtual environment (the example runs outside one). `sys.executable` shows the exact Python running. Using `python -m pip install ...` guarantees pip installs into the same Python that `python` runs.

## `requirements.txt`

```text
requests==2.32.3
rich>=13
```

`==` pins an exact version (reproducible); `>=` allows newer ones.

## Newer tools

- **uv**: a very fast all-in-one replacement for pip and venv (`uv venv`, `uv pip install`, `uv run`).
- **pyproject.toml**: the modern file for describing a project and its dependencies.

The ideas are the same: one isolated environment per project, and a file listing what it needs. (This wiki's own tools use only the standard library, so it needs no environment at all.)
