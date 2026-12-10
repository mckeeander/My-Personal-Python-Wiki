---
title: Conversions
summary: __bool__, __int__, __float__, __index__, __round__ and __complex__: turning objects into other types.
order: 08
aliases: [__bool__, __int__, __float__, __index__, __round__]
related: [bool(), int(), float(), round(), truthy]
status: draft
---
### object.__bool__()

Decides whether an object is [[truthy]], for `if obj:` and [[bool()]]. Without it, Python uses `__len__` (0 is false). Without that, every object is true.

```python
class Account:
    def __init__(self, balance):
        self.balance = balance
    def __bool__(self):
        return self.balance > 0

for acc in [Account(20), Account(0)]:
    print("can pay" if acc else "empty")
```

```output
can pay
empty
```

### object.__int__()

Called by [[int()]]:

```python
class Percent:
    def __init__(self, value):
        self.value = value
    def __int__(self):
        return round(self.value)
    def __float__(self):
        return self.value / 100

p = Percent(62.8)
print(int(p), float(p))
```

```output
63 0.628
```

### object.__float__()

Called by [[float()]]. See the example above. Return a real `float`, or Python raises [[TypeError]].

### object.__index__()

Says the object **is** a whole number, not only that it can be converted to one. Python uses it wherever only an exact integer makes sense: list indexes, slices, [[range()]], [[bin()]] and [[hex()]]:

```python
class Slot:
    def __init__(self, n):
        self.n = n
    def __index__(self):
        return self.n

items = ["a", "b", "c"]
print(items[Slot(1)], list(range(Slot(3))), bin(Slot(5)))
```

```output
b [0, 1, 2] 0b101
```

`float` has `__int__` but not `__index__`. That's why `items[1.0]` is an error even though `int(1.0)` works.

### object.__round__()

Called by [[round()]], with the number of digits if given. `math.floor`, `math.ceil` and `math.trunc` use `__floor__`, `__ceil__` and `__trunc__`:

```python
class Price:
    def __init__(self, amount):
        self.amount = amount
    def __round__(self, ndigits=None):
        return Price(round(self.amount, ndigits or 0))
    def __repr__(self):
        return f"Price({self.amount})"

print(round(Price(19.987), 2), round(Price(19.987)))
```

```output
Price(19.99) Price(20.0)
```

### object.__complex__()

Called by [[complex()]]. You'll only need it for maths-heavy classes.

```python
class Polar:
    def __init__(self, real, imag):
        self.real, self.imag = real, imag
    def __complex__(self):
        return complex(self.real, self.imag)

print(complex(Polar(1, 2)))
```

```output
(1+2j)
```
