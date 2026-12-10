---
title: REPL
summary: The interactive Python prompt (>>>), which Reads, Evaluates and Prints each line, in a Loop.
aliases: [interactive shell, Python shell]
related: [interpreter, help(), dir()]
status: draft
---
The **REPL** is what you get when you run `python` (or `python3`) with no file: a `>>>` prompt where each line runs as soon as you press Enter. The value of an expression is shown for you.

```text
>>> 2 + 3
5
>>> words = "hello world".split()
>>> words
['hello', 'world']
>>> _
['hello', 'world']
```

It's the fastest way to try something out. Some tips: `_` holds the last result, `help(thing)` and `dir(thing)` explore objects, and the up arrow brings back previous lines. Since Python 3.13, the REPL has colour, multi-line editing and paste mode. Type `exit` or press `Ctrl+D` to leave.
