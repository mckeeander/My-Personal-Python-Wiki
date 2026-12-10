---
title: free threading
summary: A Python build without the GIL, so threads can run Python code at the same time.
aliases: [free-threaded, no-GIL, nogil]
related: [GIL, thread]
status: draft
---
Normally the [[GIL]] lets only one thread run Python code at a time. **Free-threaded** Python (an optional build since 3.13, often called `python3.13t`) removes the GIL, so threads can use several CPU cores at once.

It's still experimental in 3.13. Some packages don't support it yet, and single-threaded code runs a bit slower.
