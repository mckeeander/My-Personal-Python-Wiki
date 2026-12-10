---
title: garbage collection
summary: Python freeing the memory of objects nothing refers to any more.
aliases: [garbage collector, GC]
related: [reference count, weak reference]
status: draft
---
**Garbage collection** is how Python frees memory without you asking. Mostly it uses a [[reference count]]: when the last name or container referring to an object goes away, the object is deleted right away. A separate collector finds groups of objects that only refer to each other (cycles) and frees those too.

You almost never need to think about it. The `gc` module can run the collector by hand.
