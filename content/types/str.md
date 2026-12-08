---
title: str
summary: Text: an immutable sequence of Unicode characters, written in quotes.
aliases: [string, strings]
related: [str(), repr(), format(), bytes, f-string]
order: 5
status: draft
---
A `str` holds text. Single and double quotes are the same; triple quotes allow several lines.

```python
a = 'single'
b = "double"
c = """three
lines"""
print(a, b)
print(c)
print(len("héllo"))
```

```output
single double
three
lines
5
```

## Indexing and slicing

Strings are sequences, so they support indexes, slices, `len`, `in` and loops.

```python
s = "python"
print(s[0], s[-1], s[1:4], s[::-1])
print("th" in s)
```

```output
p n yth nohtyp
True
```

## Strings are immutable

You can't change a character in place; methods return **new** strings.

```python
s = "cat"
print(s.upper(), s)
s = "b" + s[1:]
print(s)
```

```output
CAT cat
bat
```

## Common methods

| Method | Does | Example result |
|---|---|---|
| `upper()` / `lower()` | change case | `"Hi".upper()` → `'HI'` |
| `strip()` | remove surrounding whitespace | `"  hi ".strip()` → `'hi'` |
| `split(sep)` | break into a list | `"a,b".split(",")` → `['a', 'b']` |
| `join(items)` | glue a list together | `"-".join(["a", "b"])` → `'a-b'` |
| `replace(old, new)` | swap substrings | `"aaa".replace("a", "b")` → `'bbb'` |
| `find(sub)` | index of `sub`, or -1 | `"hello".find("l")` → `2` |
| `startswith()` / `endswith()` | check the ends | `"file.py".endswith(".py")` → `True` |
| `count(sub)` | how many times | `"banana".count("a")` → `3` |
| `isdigit()` / `isalpha()` | check the characters | `"42".isdigit()` → `True` |
| `title()` | capitalise each word | `"hi there".title()` → `'Hi There'` |

There are 47 string methods in all; `dir(str)` lists them.

## f-strings

Put `f` before the quotes and write expressions inside `{}`.

```python
name, price = "fig", 1.5
print(f"{name.title()} costs ${price:.2f}")
```

```output
Fig costs $1.50
```

## Escapes and raw strings

`\n` is a newline, `\t` a tab, `\\` a backslash. An `r` before the quotes turns escapes off, which helps with Windows paths and regular expressions.

```python
print("a\tb")
print(r"C:\new\folder")
```

```output
a	b
C:\new\folder
```
