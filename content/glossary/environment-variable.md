---
title: environment variable
summary: A named setting the operating system gives to every program it starts.
aliases: [environment variables, env var, env vars]
related: [os]
status: draft
---
An **environment variable** is a name and a text value that the operating system passes to programs, like `PATH` (where to find commands) or `HOME`. Programs use them for settings and secrets that shouldn't be written into the code, like API keys.

Python reads them with `os.environ` or `os.getenv()`. The values are always strings. See [[os]].
