---
title: slicing
summary: Taking part of a sequence with [start:stop:step], which makes a new sequence.
aliases: [slice notation, slices]
related: [sequence, index, slice(), list]
status: draft
---
**Slicing** pulls out a range of items from a sequence: `seq[start:stop:step]`. The stop position is **not** included, and any part can be left out.

```python
s = "abcdefgh"
print(s[2:5])
print(s[:3], s[5:])
print(s[::2])
print(s[::-1])
print(s[-3:])
```

```output
cde
abc fgh
aceg
hgfedcba
fgh
```

| Slice | Means |
|---|---|
| `[a:b]` | from `a` up to, not including, `b` |
| `[:b]` | from the start |
| `[a:]` | to the end |
| `[::2]` | every second item |
| `[::-1]` | reversed |
| `[:]` | a shallow copy of the whole thing |

Slices never raise `IndexError`: positions past the end are just trimmed. On lists, assigning to a slice replaces that part: `items[1:3] = ["x"]`.
