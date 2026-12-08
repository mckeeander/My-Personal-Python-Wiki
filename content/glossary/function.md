---
title: function
summary: A named, reusable block of code that takes arguments and returns a result.
aliases: [functions]
related: [def, lambda, method, argument, return]
status: draft
---
A **function** packages up some steps so you can run them by name, as often as you like, with different inputs. You define one with [[def]] (or [[lambda]]) and run it by *calling* it with `()`.

```python
def celsius_to_f(c):
    return c * 9 / 5 + 32

print(celsius_to_f(0), celsius_to_f(100))
print(celsius_to_f)
```

```output
32.0 212.0
<function celsius_to_f at 0x...>
```

Without `()` you get the function object itself, which you can store or pass around like any value. Python comes with dozens of built-in functions such as `len()` and `print()`.
