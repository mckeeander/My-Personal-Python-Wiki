---
title: hex()
summary: Converts an integer to a hexadecimal (base 16) string starting with 0x.
signature: hex(x)
related: [bin(), oct(), int(), format()]
status: draft
---
Hexadecimal uses sixteen digits: 0-9, then a-f. `hex()` writes an integer that way with a `0x` prefix. Hex is used for colours (`#4ade80`), memory addresses and byte values, because two hex digits are exactly one byte.

```python
print(hex(255))
print(hex(16))
print(hex(-42))
```

```output
0xff
0x10
-0x2a
```

## Back to a number, and without the prefix

```python
print(int("ff", 16))
print(int("0x4a", 16))
print(format(255, "x"), format(255, "X"), f"{10:02x}")
```

```output
255
74
ff FF 0a
```

## Reading a colour

```python
color = "4ade80"
r, g, b = (int(color[i:i + 2], 16) for i in (0, 2, 4))
print(r, g, b)
```

```output
74 222 128
```
