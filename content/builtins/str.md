---
title: str()
summary: Converts any object to its readable text form, or decodes bytes into text.
signature: str(object='')
related: [repr(), format(), bytes(), print()]
status: draft
---
`str()` gives you the readable text version of a value. [[print()]] uses it for every argument.

```python
print(str(42) + "!")
print(str(3.0), str(True), str(None))
print(str([1, "a"]))
```

```output
42!
3.0 True None
[1, 'a']
```

The list's string still shows `'a'` with quotes, because containers use [[repr()]] for their items.

## Why you need it

Python won't mix text and numbers for you, so you convert them yourself (or use an f-string, which converts for you).

```python
age = 31
print("Age: " + str(age))
print(f"Age: {age}")
print("Age: " + age)
```

```output
Age: 31
Age: 31
Traceback (most recent call last):
  File "<string>", line 4, in <module>
TypeError: can only concatenate str (not "int") to str
```

## Decoding bytes

With an encoding, `str()` turns bytes into text (the same as `.decode()`). Without one, you get the bytes' repr instead, which is rarely what you want.

```python
data = b"caf\xc3\xa9"
print(str(data, "utf-8"))
print(str(data))
```

```output
café
b'caf\xc3\xa9'
```

## Your own classes

Define `__str__` to control what `str()` and `print()` show. If you only define `__repr__`, `str()` uses that.
