---
title: index
summary: The position of an item in a sequence, counting from 0.
aliases: [indexes, indices, indexing]
related: [list, len(), IndexError]
status: draft
---
An **index** is an item's position in a sequence such as a list, tuple or string. Python counts from **0**, so the first item is at index 0 and the last is at `len(seq) - 1`. Negative indexes count back from the end: `-1` is the last item.

```python
word = "python"
print(word[0], word[5], word[-1])
```

```output
p n n
```
