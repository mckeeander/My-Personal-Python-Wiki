---
title: method
summary: A function that belongs to an object, called with obj.method().
aliases: [methods]
related: [function, attribute, class, self]
status: draft
---
A **method** is a function defined inside a class. When you call it on an object, Python passes that object in automatically as the first argument (`self`).

```python
text = "hello"
print(text.upper())
print(str.upper(text))
```

```output
HELLO
HELLO
```

Both lines do the same thing: `text.upper()` is shorthand for `str.upper(text)`. That's why methods written in a class have `self` as their first parameter.

Some methods change the object in place and return `None` (like `list.sort()`); others return a new value and leave the original alone (like `str.upper()`).
