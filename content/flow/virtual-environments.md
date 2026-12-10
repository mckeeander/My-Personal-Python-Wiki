---
title: Virtual environments & pip
summary: Install packages with pip, and keep each project's packages separate with venv.
order: 30
aliases: [Virtual environments, venv, pip, requirements.txt, uv]
related: [Modules & imports, ModuleNotFoundError, package]
status: draft
---
**pip** installs packages from PyPI (the Python Package Index), like `requests` or `pandas`. A **virtual environment** is a private folder of packages for one project. Projects that need different versions of a package can't break each other.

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

While it's active, `python` and `pip` mean the project's copies, and your prompt shows `(.venv)`.

Someone else (or you, on another computer) can set it up again with:

```text
$ python3 -m venv .venv
$ source .venv/bin/activate
(.venv) $ pip install -r requirements.txt
```

Add `.venv/` to `.gitignore`. Commit `requirements.txt` instead.

## Which Python am I using?

The most common cause of [[ModuleNotFoundError]] is installing a package into one Python and running another. To check:

```python
import sys
print(sys.prefix != sys.base_prefix)
```

```output
False
```

`True` means you're inside a virtual environment (this example runs outside one). `sys.executable` shows exactly which Python is running. `python -m pip install ...` makes sure pip installs into the same Python that `python` runs.

## `requirements.txt`

```text
requests==2.32.3
rich>=13
```

`==` pins an exact version, so every install is the same. `>=` allows newer versions.

## Newer tools

- **uv**: a very fast tool that replaces pip and venv (`uv venv`, `uv pip install`, `uv run`).
- **pyproject.toml**: the newer file for describing a project and what it needs.

The ideas are the same: one separate environment per project, and a file that lists what it needs. (This wiki's tools use only the standard library, so it needs no environment.)
