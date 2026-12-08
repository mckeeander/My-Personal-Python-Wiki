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

## Handy methods

```python
n = 255
print(n.bit_length())
print((-5).__abs__(), abs(-5))
print((7).is_integer())
```

```output
8
5 5
True
```

`int` is immutable: `n += 1` makes a new int and rebinds the name.
