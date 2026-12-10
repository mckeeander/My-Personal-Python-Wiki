---
title: async context manager
summary: An object used with async with, whose setup and clean-up can wait.
aliases: [asynchronous context manager]
related: ["Async & await", Async dunders]
status: draft
---
An **async context manager** is like a normal [[Context managers|context manager]], but its setup and clean-up are coroutines, so they can wait (for a network connection to open, for example). You use one with `async with` inside an `async def`.

It defines `__aenter__` and `__aexit__` instead of `__enter__` and `__exit__`. See [[Async dunders]] and [[Async & await]].
