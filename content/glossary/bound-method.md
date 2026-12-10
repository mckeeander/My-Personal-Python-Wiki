---
title: bound method
summary: A method taken from an object, with that object already attached as self.
aliases: [bound methods]
related: [method, self]
status: draft
---
When you write `obj.method` without calling it, you get a **bound method**: the function plus the object it came from. Calling it later passes that object as `self` for you.

```python
shout = "hi".upper
print(shout)
print(shout())
```

```output
<built-in method upper of str object at 0x...>
HI
```

That's why you can pass `obj.method` to things like [[map()]] or a button's callback.
