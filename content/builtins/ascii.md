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

Use it when logging or debugging text where you need to *see* exactly which characters are there, or when writing to something that only accepts ASCII. Most of the time you'll use [[repr()]] instead.
