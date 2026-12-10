---
title: raw string
summary: A string with r before the quotes, where backslashes aren't escapes.
aliases: [raw strings, r-string]
related: [escape sequence, re]
status: draft
---
In a **raw string**, written `r"..."`, a backslash is just a backslash. [[escape sequence|Escape sequences]] like `\n` aren't turned into special characters.

```python
print("C:\\new")
print(r"C:\new")
print(len(r"\n"))
```

```output
C:\new
C:\new
2
```

Use raw strings for regular expressions ([[re]]) and Windows paths.
