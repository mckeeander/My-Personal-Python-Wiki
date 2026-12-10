---
title: getattr()
summary: Reads an attribute from an object using its name as a string, with an optional default.
signature: getattr(object, name, default)
related: [setattr(), hasattr(), delattr(), dir()]
status: draft
---
`getattr(obj, "name")` is the same as `obj.name`, except the attribute name is a string. This lets you choose the attribute while the program runs.

```python
class Dog:
    sound = "woof"
    legs = 4

for attr in ["sound", "legs"]:
    print(attr, getattr(Dog, attr))
```

```output
sound woof
legs 4
```

## A default instead of an error

When you pass a third argument, `getattr` returns it if the attribute doesn't exist, instead of raising `AttributeError`.

```python
class Dog:
    sound = "woof"

print(getattr(Dog, "tail", "no tail info"))
print(getattr(Dog, "tail"))
```

```output
no tail info
Traceback (most recent call last):
  File "<string>", line 5, in <module>
AttributeError: type object 'Dog' has no attribute 'tail'
```

## Calling a method by name

Methods are attributes too, so `getattr` can pick a method from a string:

```python
text = "Hello"
for name in ["upper", "lower", "swapcase"]:
    print(getattr(text, name)())
```

```output
HELLO
hello
hELLO
```

This is the safe alternative to building code strings for [[eval()]].
