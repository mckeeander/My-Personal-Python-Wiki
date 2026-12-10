---
title: chr()
summary: Turns a Unicode code point (a number) into the character it stands for.
signature: chr(i)
related: [ord(), ascii(), str()]
status: draft
---
Every character has a number, called its Unicode *code point*. `chr()` turns a number into a character. [[ord()]] does the reverse.

```python
print(chr(65), chr(97))
print(chr(8364))
print(ord("A"))
```

```output
A a
€
65
```

## Walking through the alphabet

Letters have consecutive numbers, so you can do arithmetic on them:

```python
start = ord("a")
print("".join(chr(start + i) for i in range(5)))
```

```output
abcde
```

## Limits

Code points run from 0 to 1,114,111 (`0x10FFFF`). Anything outside that raises `ValueError`.

```python
print(chr(1_114_112))
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ValueError: chr() arg not in range(0x110000)
```
