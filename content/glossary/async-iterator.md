---
title: async iterator
summary: An iterator whose next item has to be awaited. Used by async for.
aliases: [asynchronous iterator, async iterable, asynchronous iterable]
related: [Async dunders, anext()]
status: draft
---
An **async iterator** gives out items like a normal [[iterator]], but getting each item can involve waiting. It has `__aiter__` and `__anext__` methods, and it raises [[StopAsyncIteration]] when it's finished.

`async for` uses one for you. [[aiter()]] and [[anext()]] are the async versions of `iter()` and `next()`.
