---
title: sequence
summary: An ordered collection you can index by position and get the length of: list, tuple, str, range, bytes.
aliases: [sequences]
related: [index, slicing, iterable, mapping]
status: draft
---
A **sequence** keeps its items in order and lets you reach them by integer position. The built-in sequences are `list`, `tuple`, `str`, `range`, `bytes` and `bytearray`.

All sequences support the same core operations:

```python
for seq in ["abc", [1, 2, 3], (1, 2, 3), range(1, 4)]:
    print(len(seq), seq[0], seq[-1], seq[1:])
```

```output
3 a c bc
3 1 3 [2, 3]
3 1 3 (2, 3)
3 1 3 range(2, 4)
```

Every sequence is iterable, but not every iterable is a sequence: sets and dicts have no positions, and generators have no length.
