---
title: path-like object
summary: Anything that works as a file path: a str, bytes, or a pathlib.Path.
aliases: [path-like]
related: [pathlib, open()]
status: draft
---
A **path-like object** is anything Python accepts as a file path. Strings and `pathlib.Path` objects are the common ones. [[open()]], everything in [[os]], and most file functions accept either, so you can pass a `Path` straight to `open()`.

Your own classes can be path-like by defining `__fspath__`.
