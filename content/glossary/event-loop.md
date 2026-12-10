---
title: event loop
summary: The part of asyncio that runs coroutines, switching between them while they wait.
aliases: [event loops]
related: ["Async & await", coroutine function]
status: draft
---
The **event loop** is the scheduler for async code. It runs one coroutine until it reaches an `await` that has to wait, then switches to another that's ready. That's how one thread can handle many network requests at once.

`asyncio.run(main())` starts an event loop, runs `main()` to the end, then closes the loop. See [[Async & await]].
