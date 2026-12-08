---
title: bin()
summary: Converts an integer to a binary string starting with 0b.
signature: bin(x)
related: [hex(), oct(), int(), format()]
status: draft
---
`bin()` writes an integer in base 2 (just 0s and 1s) as a string, with a `0b` prefix so you can tell it's binary.

```python
print(bin(5))
print(bin(255))
print(bin(-5))
```

```output
0b101
0b11111111
-0b101
```

## Going back, and dropping the prefix

[[int()]] with base 2 turns a binary string back into a number. For binary without `0b`, use [[format()]] or an f-string.

```python
print(int("101", 2))
print(int("0b101", 0))
print(format(5, "b"))
print(f"{5:08b}")
```

```output
5
5
101
00000101
```

`08b` means "binary, padded with zeros to 8 digits", handy for showing bytes.
