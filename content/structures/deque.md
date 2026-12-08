---
title: deque
summary: A double-ended queue from collections: fast adds and removes at both ends.
signature: collections.deque(iterable=(), maxlen=None)
related: [list, Counter, defaultdict]
order: 07
status: draft
---
A `deque` (say "deck") is like a list optimised for both ends. Adding or removing at the **front** of a list is slow, because every other item has to shift; a deque does it instantly.

```python
from collections import deque

q = deque(["b", "c"])
q.appendleft("a")
q.append("d")
print(q)
print(q.popleft(), q.pop())
print(q)
```

```output
deque(['a', 'b', 'c', 'd'])
a d
deque(['b', 'c'])
```

## As a queue (first in, first out)

```python
from collections import deque

line = deque()
for person in ["Ana", "Ben", "Cal"]:
    line.append(person)
while line:
    print("serving", line.popleft())
```

```output
serving Ana
serving Ben
serving Cal
```

## Keeping only the last N items

With `maxlen`, old items fall off the other end automatically.

```python
from collections import deque

recent = deque(maxlen=3)
for page in ["home", "about", "blog", "contact"]:
    recent.append(page)
print(list(recent))
```

```output
['about', 'blog', 'contact']
```

## Rotating

```python
from collections import deque
d = deque([1, 2, 3, 4])
d.rotate(1)
print(d)
```

```output
deque([4, 1, 2, 3])
```

Indexing the middle of a deque is slower than a list, so use a list when you mostly access items by position.
