---
title: Arithmetic dunders
summary: __add__, __mul__ and friends, their reflected (__radd__) and in-place (__iadd__) versions, and unary operators.
order: 04
aliases: [operator overloading, __add__, __radd__, __iadd__]
related: [Arithmetic operators, NotImplemented, Bitwise operators]
status: draft
---
Define these and your objects work with `+`, `*` and the rest. This is called *operator overloading*.

| Operator | Normal | Reflected | In-place |
|---|---|---|---|
| `+` | `__add__` | `__radd__` | `__iadd__` |
| `-` | `__sub__` | `__rsub__` | `__isub__` |
| `*` | `__mul__` | `__rmul__` | `__imul__` |
| `/` | `__truediv__` | `__rtruediv__` | `__itruediv__` |
| `//` | `__floordiv__` | `__rfloordiv__` | `__ifloordiv__` |
| `%` | `__mod__` | `__rmod__` | `__imod__` |
| `**` | `__pow__` | `__rpow__` | `__ipow__` |
| `@` | `__matmul__` | `__rmatmul__` | `__imatmul__` |
| `&`, `\|`, `^`, `<<`, `>>` | `__and__`, `__or__`, `__xor__`, `__lshift__`, `__rshift__` | `__r…__` | `__i…__` |

### object.__add__()

`a + b` calls `a.__add__(b)`. Return a **new** object; don't change `self`:

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return Vector(self.x + other.x, self.y + other.y)
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

print(Vector(1, 2) + Vector(10, 20))
```

```output
Vector(11, 22)
```

### object.__mul__()

`a * b`. The other value doesn't have to be the same type:

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)
    def __rmul__(self, k):
        return self * k
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

print(Vector(1, 2) * 3)
print(3 * Vector(1, 2))
```

```output
Vector(3, 6)
Vector(3, 6)
```

### object.__radd__()

The **reflected** methods handle the value being on the right. For `3 * v`, Python first tries `int.__mul__(3, v)`, which returns [[NotImplemented]], then tries `v.__rmul__(3)`. That's why the example above needs `__rmul__`.

`__radd__` also makes [[sum()]] work, because `sum` starts from `0 + first_item`:

```python
class Money:
    def __init__(self, cents):
        self.cents = cents
    def __add__(self, other):
        return Money(self.cents + other.cents)
    def __radd__(self, other):
        if other == 0:
            return self
        return NotImplemented

total = sum([Money(150), Money(250)])
print(total.cents)
```

```output
400
```

### object.__iadd__()

The **in-place** version, for `a += b`. If it's missing, Python falls back to `a = a + b`. Mutable objects define it to change themselves instead of building a new object, which is why `+=` on a list changes it everywhere:

```python
a = [1, 2]
b = a
a += [3]
print(b)

x = (1, 2)
y = x
x += (3,)
print(y)
```

```output
[1, 2, 3]
(1, 2)
```

Lists have `__iadd__`; tuples don't, so `x` gets a new tuple and `y` is untouched.

### object.__neg__()

The unary operators: `-a` calls `__neg__`, `+a` calls `__pos__`, `~a` calls `__invert__`, and [[abs()]] calls `__abs__`:

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __neg__(self):
        return Vector(-self.x, -self.y)
    def __abs__(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

print(-Vector(3, 4), abs(Vector(3, 4)))
```

```output
Vector(-3, -4) 5.0
```

Only overload operators where the meaning is obvious. `+` for joining vectors or money makes sense; `+` meaning "save to database" would confuse everyone.
