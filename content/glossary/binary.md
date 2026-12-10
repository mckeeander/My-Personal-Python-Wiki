---
title: binary number
summary: Base 2: writing numbers with only 0 and 1. Computers store everything this way.
aliases: [binary numbers, base 2]
related: [bin(), hexadecimal]
status: draft
---
**Binary** is base 2. Each digit (a *bit*) is worth double the one to its right: `101` in binary is 4 + 0 + 1 = 5. Python writes binary literals with `0b`.

```python
print(0b101, bin(5), int("101", 2))
```

```output
5 0b101 5
```

Eight bits make a byte. See [[bin()]] and [[Bitwise operators]].
