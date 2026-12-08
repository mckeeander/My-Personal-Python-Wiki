---
title: ord()
summary: Returns the Unicode code point (number) of a single character.
signature: ord(c)
related: [chr(), ascii(), bytes()]
status: draft
---
`ord()` is the opposite of [[chr()]]: give it one character and it returns that character's number.

```python
print(ord("A"), ord("a"), ord("0"))
print(ord("€"))
print(chr(ord("A") + 1))
```

```output
65 97 48
8364
B
```

## A simple shift cipher

Because letters are consecutive numbers, `ord` and `chr` together can shift them.

```python
def shift(text, n):
    return "".join(chr((ord(c) - 97 + n) % 26 + 97) for c in text)

print(shift("hello", 3))
print(shift("khoor", -3))
```

```output
khoor
hello
```

`97` is `ord("a")`; `% 26` wraps around from z back to a.

## Gotcha: exactly one character

```python
ord("ab")
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: ord() expected a character, but string of length 2 found
```
