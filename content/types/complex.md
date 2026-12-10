---
title: complex
summary: Numbers with a real part and an imaginary part, written like 3+4j.
related: [complex(), float, abs()]
order: 3
status: draft
---
A `complex` number has a real part and an imaginary part. Python writes the imaginary unit as `j`.

```python
z = 3 + 4j
print(type(z))
print(z.real, z.imag)
print(z.conjugate())
print(abs(z))
```

```output
<class 'complex'>
3.0 4.0
(3-4j)
5.0
```

They work with `+`, `-`, `*`, `/` and `**`, but not with `<` or `>`, because complex numbers have no natural order.

```python
print((1 + 2j) * (1 - 2j))
print((1 + 1j) < (2 + 2j))
```

```output
(5+0j)
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: '<' not supported between instances of 'complex' and 'complex'
```

The `cmath` module has complex versions of `sqrt`, `exp` and similar functions. Outside of maths, science and engineering, you'll rarely use complex numbers.

## Methods and attributes

### complex.real

The real part, as a float.

```python
print((3 + 4j).real)
```

```output
3.0
```

### complex.imag

The imaginary part, as a float.

```python
print((3 + 4j).imag)
```

```output
4.0
```

### complex.conjugate()

Returns the number with the sign of the imaginary part flipped.

```python
z = 3 + 4j
print(z.conjugate(), z * z.conjugate())
```

```output
(3-4j) (25+0j)
```

