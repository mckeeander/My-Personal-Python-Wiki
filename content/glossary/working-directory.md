---
title: working directory
summary: The folder a program is running in. Relative paths start from here.
aliases: [current directory, current working directory, cwd]
related: [relative path, os]
status: draft
---
The **working directory** (or current directory) is the folder your program treats as "here". A [[relative path]] like `"notes.txt"` is looked up in it. It's the folder you ran Python *from*, which isn't always the folder the script is in.

`os.getcwd()` shows it, and `Path.cwd()` gives it as a `Path`. See [[os]].
