---
title: off-by-one error
summary: A bug where a count or index is one too many or one too few.
aliases: [off-by-one, off by one, fencepost error]
related: [IndexError, range()]
status: draft
---
An **off-by-one error** happens when a loop runs one time too many or too few, or an index is one past the end. It's easy to do because indexes start at 0 and [[range()]] stops *before* its end.

```python
items = ["a", "b", "c"]
print(items[len(items) - 1])
print(list(range(1, 4)))
```

```output
c
[1, 2, 3]
```

`items[len(items)]` would raise [[IndexError]]. Looping directly over items (`for x in items`) avoids indexes completely.
