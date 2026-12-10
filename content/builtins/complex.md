---
title: complex()
summary: Makes a complex number, which has a real part and an imaginary part.
signature: complex(real=0, imag=0)
related: [float(), int(), abs()]
status: draft
---
A complex number has a real part and an imaginary part. Python writes the imaginary part with `j` (engineers' notation for the square root of -1). They're used in maths, physics and signal processing. Most everyday code never uses them.

```python
z = complex(3, 4)
print(z)
print(z.real, z.imag)
print(abs(z))
print(complex("1+2j"))
```

```output
(3+4j)
3.0 4.0
5.0
(1+2j)
```

You can also write them directly: `3 + 4j`. The parts are always floats.

## Arithmetic

```python
a = 1 + 2j
b = 3 - 1j
print(a + b)
print(a * b)
print((1j) ** 2)
```

```output
(4+1j)
(5+5j)
(-1+0j)
```

`1j ** 2` is -1. That's the defining rule of imaginary numbers.

## Gotcha: no spaces in the string

```python
complex("1 + 2j")
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ValueError: complex() arg is a malformed string
```
