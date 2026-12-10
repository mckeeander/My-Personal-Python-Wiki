---
title: exit code
summary: The number a program gives back when it ends: 0 for success, anything else for failure.
aliases: [exit codes, exit status, return code]
related: [SystemExit, sys]
status: draft
---
When a program ends, it hands an **exit code** back to whatever started it. `0` means it worked. Any other number means something went wrong. Scripts and tools like CI check this number.

A Python program exits with `0` when it finishes normally and `1` after an uncaught exception. `sys.exit(2)` picks the code yourself. See [[SystemExit]].
