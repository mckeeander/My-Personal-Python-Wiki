---
title: hash()
summary: Returns an object's hash value, the number dicts and sets use to find it quickly.
signature: hash(object)
related: [id(), set(), dict(), frozenset()]
status: draft
---
A hash is an integer worked out from a value. Equal values always have equal hashes. This lets dicts and sets go straight to where a key should be instead of searching through everything.

```python
print(hash(42))
print(hash("abc") == hash("abc"))
print(hash(1) == hash(1.0) == hash(True))
```

```output
42
True
True
```

`1`, `1.0` and `True` are equal, so they must hash the same. That's also why they count as the same dict key.

## Only hashable things

Mutable containers like lists, dicts and sets can't be hashed. Their contents could change, and then their hash would be wrong.

```python
print(hash((1, 2)) == hash((1, 2)))
print(hash([1, 2]))
```

```output
True
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: unhashable type: 'list'
```

You'll see this error when you try to use a list as a dict key or put one in a set. Use a tuple instead.

## Gotcha: string hashes change between runs

For security, Python randomises string hashes each time it starts. Don't save a hash to a file and expect it to match next time. For hashes that stay the same, use the `hashlib` module.
