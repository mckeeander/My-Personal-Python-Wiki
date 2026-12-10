---
title: standard streams
summary: stdin, stdout and stderr: a program's default input, output and error output.
aliases: [stdin, stdout, stderr, standard output, standard input, standard error]
related: [sys, print()]
status: draft
---
Every program starts with three **standard streams**:

| Stream | Python | What it is |
|---|---|---|
| standard input | `sys.stdin` | what [[input()]] reads |
| standard output | `sys.stdout` | where [[print()]] writes |
| standard error | `sys.stderr` | for error messages and warnings |

They all show in the terminal, but they can be redirected separately: `python app.py > out.txt` sends stdout to a file while errors still appear on screen. See [[sys]].
