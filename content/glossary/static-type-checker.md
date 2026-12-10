---
title: static type checker
summary: A tool like mypy or Pyright that checks type hints without running the code.
aliases: [type checker, type checkers, Pyright]
related: [Type hints, typing]
status: draft
---
A **static type checker** reads your code and its [[Type hints]] and reports type mistakes before you run anything, like passing a `str` where an `int` is expected. mypy and Pyright are the common ones. Pyright is built into VS Code's Python support.

Python itself ignores type hints at runtime, so a type checker is the only thing that enforces them.
