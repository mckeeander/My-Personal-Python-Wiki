---
title: hexadecimal
summary: Base 16: digits 0-9 then a-f. Used for colours, bytes and memory addresses.
aliases: [base 16]
related: [hex(), binary]
status: draft
---
**Hexadecimal** (hex) is base 16. After 0-9, the letters a-f stand for 10 to 15. Two hex digits make exactly one byte (0 to 255), which is why hex is used for colours like `#4ade80` and for byte values. Python writes hex literals with `0x`.

```python
print(0xff, hex(255), int("ff", 16))
```

```output
255 0xff 255
```

See [[hex()]].
