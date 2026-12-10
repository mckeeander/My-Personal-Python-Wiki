---
title: import path
summary: The list of folders Python searches when you import a module: sys.path.
aliases: [sys.path, module search path]
related: ["Modules & imports", sys, ModuleNotFoundError]
status: draft
---
The **import path** is `sys.path`: the folders Python checks, in order, when you write `import something`. It starts with the folder of the script you ran, then the standard library, then installed packages.

The first match wins. That's why a file of your own called `random.py` hides the real `random` module. See [[Modules & imports]] and [[sys]].
