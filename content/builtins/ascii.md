---
title: ascii()
summary: Like repr(), but escapes every non-ASCII character so the result is plain ASCII.
signature: ascii(object)
related: [repr(), str(), ord(), chr()]
status: draft
---
`ascii()` returns the same text as [[repr()]], except any character outside basic ASCII (accented letters, emoji, other alphabets) is replaced by an escape like `\xe9` or `ü`.

```python
print(repr("café"))
print(ascii("café"))
print(ascii(["naïve", 1]))
```

```output
'café'
'caf\xe9'
['na\xefve', 1]
```

When it's useful: logging or debugging text where you need to *see* exactly which characters are there, or writing to something that only accepts ASCII. Day to day, you'll use [[repr()]] far more often.
