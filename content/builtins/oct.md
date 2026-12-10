---
title: oct()
summary: Converts an integer to an octal (base 8) string starting with 0o.
signature: oct(x)
related: [bin(), hex(), int(), format()]
status: draft
---
Octal uses the digits 0-7. `oct()` writes an integer in base 8 with a `0o` prefix.

```python
print(oct(8))
print(oct(64))
print(oct(-9))
print(int("0o17", 8), int("17", 8))
```

```output
0o10
0o100
-0o11
15 15
```

## Where you'll see octal

It's mostly used for Unix file permissions, where each digit is a set of read/write/execute flags.

```python
mode = 0o755
print(mode)
print(format(mode, "o"))
```

```output
493
755
```

`0o755` written in code is the integer 493.
