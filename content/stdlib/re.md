---
title: re
summary: Regular expressions: find, check, split and replace text that matches a pattern.
signature: import re
aliases: [regex, regular expressions]
related: [str, str.split(), str.replace(), String formatting]
order: 05
status: draft
---
A **regular expression** (regex) is a short pattern that describes text: "one or more digits", "a word that starts with a capital", "something like an email". The `re` module searches strings for those patterns.

When plain [[str]] methods (`in`, `.startswith()`, `.split()`, `.replace()`) are enough, use them. They're easier to read. Use `re` when the text you're looking for varies.

> **Write patterns as raw strings:** `r"\d+"`. In a normal string, Python itself would try to read the backslashes before `re` sees them.

## The pattern cheat sheet

| Pattern | Matches |
|---|---|
| `.` | any character except a newline |
| `\d` `\w` `\s` | a digit, a word character (letter, digit, `_`), whitespace |
| `\D` `\W` `\S` | the opposite of each |
| `[abc]` `[a-z]` `[^0-9]` | one of these, a range, anything but these |
| `*` `+` `?` | 0 or more, 1 or more, 0 or 1 of what's before |
| `{3}` `{2,4}` | exactly 3, between 2 and 4 |
| `^` `$` | the start, the end of the string |
| `\b` | a word boundary |
| `(...)` | a group: capture this part |
| `a\|b` | `a` or `b` |

### re.search()

Finds the **first** match anywhere in the string. It returns a match object, or [[None]] if there's no match, so check the result before using it.

```python
import re

m = re.search(r"\d+", "Order 66 shipped")
print(m.group(), m.start())
print(re.search(r"\d+", "no numbers"))
```

```output
66 6
None
```

### re.match()

Like `search`, but only matches at the **start** of the string.

```python
import re

print(re.match(r"\d+", "Order 66"))
print(re.match(r"\w+", "Order 66").group())
```

```output
None
Order
```

### re.fullmatch()

Matches only if the **whole** string fits the pattern. Use it to check input.

```python
import re

date = r"\d{4}-\d{2}-\d{2}"
print(bool(re.fullmatch(date, "2026-12-08")))
print(bool(re.fullmatch(date, "2026-12-8")))
```

```output
True
False
```

### re.findall()

Returns every match as a list of strings. With groups in the pattern, you get a tuple of the groups for each match.

```python
import re

print(re.findall(r"\d+", "3 cats, 12 dogs, 1 owl"))
print(re.findall(r"(\w+)@(\w+)\.com", "ana@mail.com, ben@site.com"))
```

```output
['3', '12', '1']
[('ana', 'mail'), ('ben', 'site')]
```

### re.finditer()

Like `findall`, but gives match objects one at a time, so you also get where each match was.

```python
import re

for m in re.finditer(r"[A-Z]\w*", "Ana met Ben in Paris"):
    print(m.group(), m.span())
```

```output
Ana (0, 3)
Ben (8, 11)
Paris (15, 20)
```

### re.sub()

Replaces every match. In the replacement, `\1` and `\2` stand for what each group matched.

```python
import re

print(re.sub(r"\s+", " ", "too    many   spaces"))
print(re.sub(r"(\d+)-(\d+)", r"\2-\1", "10-20"))
```

```output
too many spaces
20-10
```

### re.split()

Splits wherever the pattern matches. It's like `str.split()`, but the separator can vary.

```python
import re

print(re.split(r"[,;]\s*", "a, b;c,  d"))
```

```output
['a', 'b', 'c', 'd']
```

### re.compile()

Turns a pattern into an object you can reuse. It's clearer when the same pattern is used in several places.

```python
import re

five_letters = re.compile(r"\b\w{5}\b")
print(five_letters.findall("these words have exactly five chars"))
```

```output
['these', 'words', 'chars']
```

## Named groups

`(?P<name>...)` gives a group a name, so you can get it back by name instead of by number.

```python
import re

m = re.search(r"(?P<user>\w+)@(?P<site>[\w.]+)", "write to ana@example.com")
print(m["user"], m["site"])
print(m.groupdict())
```

```output
ana example.com
{'user': 'ana', 'site': 'example.com'}
```

## Greedy and lazy

`*` and `+` take as **much** as they can. Add `?` after them to take as little as possible.

```python
import re

html = "<b>bold</b>"
print(re.findall(r"<.+>", html))
print(re.findall(r"<.+?>", html))
```

```output
['<b>bold</b>']
['<b>', '</b>']
```
