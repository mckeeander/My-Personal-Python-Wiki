---
title: TimeoutError
summary: Raised when an operation takes longer than its time limit.
parent: OSError
related: [ConnectionError, OSError, async]
status: draft
---
Network connections, locks and async operations with a timeout raise `TimeoutError` when the time runs out. Since 3.11, `asyncio`'s timeouts use this same built-in class.

```python
import asyncio

async def slow():
    await asyncio.sleep(10)

async def main():
    try:
        await asyncio.wait_for(slow(), timeout=0.05)
    except TimeoutError:
        print("gave up after 0.05s")

asyncio.run(main())
```

```output
gave up after 0.05s
```

The fix depends on the cause: try again, raise the limit, or tell the user the service is slow or can't be reached.
