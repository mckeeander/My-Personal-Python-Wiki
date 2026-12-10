---
title: String formatting
summary: Put values into text with f-strings and format specs: padding, decimals, thousands and more.
order: 16
aliases: [f-strings, format spec, formatting]
related: [f-string, str.format(), format(), str]
status: draft
---
An [[f-string]] is a string with an `f` before the quote. Anything inside `{}` is run as Python and put into the text:

```python
name, score = "Ana", 9.456
print(f"{name} scored {score}")
print(f"{name.upper()} has {len(name)} letters, double: {score * 2}")
```

```output
Ana scored 9.456
ANA has 3 letters, double: 18.912
```

## Format specs: after the colon

A `:` inside the braces controls **how** the value is shown.

```python
price = 1234.5
print(f"{price:.2f}")
print(f"{price:,.2f}")
print(f"{0.257:.1%}")
print(f"{42:05d}")
print(f"{255:x} {255:b}")
print(f"{1_500_000:.2e}")
```

```output
1234.50
1,234.50
25.7%
00042
ff 11111111
1.50e+06
```

## Alignment and width

`<` is left, `>` is right and `^` is centre, followed by a width. A character before the arrow fills the empty space:

```python
for item, cost in [("tea", 2.5), ("cake", 12)]:
    print(f"{item:<8}|{cost:>7.2f}")
print(f"{'menu':*^14}")
```

```output
tea     |   2.50
cake    |  12.00
*****menu*****
```

## Debugging with `=`

Add `=` to print the expression and its value. This is useful for quick checks:

```python
x, items = 7, [1, 2]
print(f"{x=}, {len(items)=}")
print(f"{x * 2 = }")
```

```output
x=7, len(items)=2
x * 2 = 14
```

## `!r` for `repr()`

`!r` shows the [[repr()]], with quotes, so you can see spaces and types:

```python
word = "hi "
print(f"[{word}] [{word!r}]")
```

```output
[hi ] ['hi ']
```

## Older styles

You'll see these in older code. They work, but f-strings are clearer:

```python
print("{} is {}".format("Ana", 31))
print("%s is %d" % ("Ana", 31))
```

```output
Ana is 31
Ana is 31
```

`str.format()` is still useful when the template is stored apart from the values.
