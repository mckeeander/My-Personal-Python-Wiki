---
title: awaitable
summary: Anything you can put after await: a coroutine, a task or a future.
aliases: [awaitables]
related: [await, coroutine function]
status: draft
---
An **awaitable** is an object you can use with [[await]]. The three kinds you'll meet are coroutines (what calling an `async def` function gives you), tasks (`asyncio.create_task(...)`) and futures.

Ordinary values aren't awaitable: `await 5` raises `TypeError`. See [[Async & await]].
