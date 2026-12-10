---
title: GIL
summary: The global interpreter lock: only one thread runs Python code at a time in standard CPython.
aliases: [global interpreter lock]
related: [thread, free threading]
status: draft
---
The **GIL** (global interpreter lock) is a lock in CPython that lets only one [[thread]] run Python code at a time. It keeps the interpreter's internals simple and safe.

Threads still help when your program waits on files or the network, because a thread releases the GIL while it waits. For heavy calculations on several CPU cores, use the `multiprocessing` module, or the [[free threading]] build.
