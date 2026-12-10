---
title: deprecated
summary: Still works, but is going to be removed. Stop using it.
aliases: [deprecation, soft deprecated]
related: [DeprecationWarning, backward compatibility]
status: draft
---
A **deprecated** feature still works but has been marked for removal in a later version. Python usually shows a [[DeprecationWarning]] when you use one. When you see it, switch to the replacement it names, before the old way stops working.

A **soft deprecated** feature isn't scheduled for removal, but there's a better way and it won't get new features. `os.popen()` is an example: use `subprocess` instead.
