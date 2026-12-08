---
title: int
summary: Whole numbers, positive or negative, with no size limit.
aliases: [integer, integers]
related: [int(), float, bool, divmod()]
order: 1
status: draft
---
An `int` is a whole number: `0`, `42`, `-7`. Python integers can be as big as your memory allows; they never overflow.

```python
print(2 ** 100)
print(type(42))
print(1_000_000 + 1)
```

```output
1267650600228229401496703205376
<class 'int'>
1000001
```

Underscores in a number are ignored; they just make big numbers readable.

## Arithmetic

| Operator | Meaning | `7 op 2` |
|---|---|---|
| `+` `-` `*` | add, subtract, multiply | `9`, `5`, `14` |
| `/` | true division, always a float | `3.5` |
| `//` | floor division (round down) | `3` |
| `%` | remainder (modulo) | `1` |
| `**` | power | `49` |

```python
print(7 / 2, 7 // 2, 7 % 2, 7 ** 2)
print(6 / 3)
```

```output
3.5 3 1 49
2.0
```

`/` always gives a float, even when it divides evenly. Use `//` to stay in integers.

## Other ways to write integers

```python
print(0b1010, 0o17, 0xff)
```

```output
10 15 255
```

Binary (`0b`), octal (`0o`) and hexadecimal (`0x`) literals are all plain ints. See [[bin()]], [[oct()]], [[hex()]].

## Methods and attributes

Integers have 7 methods and 4 attributes. Call a method on a literal with brackets, `(255).bit_length()`, because `255.bit_length()` would look like a decimal point.

### int.bit_length()

How many bits are needed to write the number in binary (ignoring the sign).

```python
print((255).bit_length(), (256).bit_length(), (-5).bit_length())
```

```output
8 9 3
```

### int.bit_count()

How many 1s are in the binary form, the "population count" (3.10+).

```python
print(bin(10), (10).bit_count())
```

```output
0b1010 2
```

### int.to_bytes()

`to_bytes(length=1, byteorder="big", *, signed=False)` turns the number into raw bytes. `"big"` puts the most significant byte first.

```python
print((1024).to_bytes(2, "big"))
print((1024).to_bytes(2, "little"))
print((-1).to_bytes(1, signed=True))
```

```output
b'\x04\x00'
b'\x00\x04'
b'\xff'
```

### int.from_bytes()

A class method, the reverse of `to_bytes()`: `int.from_bytes(data, byteorder="big", *, signed=False)`.

```python
print(int.from_bytes(b"\x04\x00", "big"))
print(int.from_bytes(b"\xff", signed=True))
```

```output
1024
-1
```

### int.as_integer_ratio()

Returns the number as a fraction `(numerator, denominator)`; for an int the denominator is always 1. It exists so ints and floats can be treated alike.

```python
print((7).as_integer_ratio())
```

```output
(7, 1)
```

### int.is_integer()

Always `True` for an int (3.12+). It exists to match [[float.is_integer()]], so code can call it on any number.

```python
print((7).is_integer())
```

```output
True
```

### int.conjugate()

Returns the complex conjugate, which for a real number is itself. It's here so ints can be used anywhere complex numbers are.

```python
print((5).conjugate())
```

```output
5
```

### int.real

The real part: the number itself.

```python
print((5).real)
```

```output
5
```

### int.imag

The imaginary part: always `0` for an int.

```python
print((5).imag)
```

```output
0
```

### int.numerator

The top of the fraction: the number itself.

```python
print((5).numerator)
```

```output
5
```

### int.denominator

The bottom of the fraction: always `1`. Together with `numerator`, it lets ints work alongside `fractions.Fraction`.

```python
from fractions import Fraction
print((5).denominator, Fraction(3, 4) + 1)
```

```output
1 7/4
```

`int` is immutable: `n += 1` makes a new int and rebinds the name.
