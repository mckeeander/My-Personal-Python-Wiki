---
title: Scope
summary: Scope refers to where a name can be seen: local, enclosing, global and built-in (LEGB), plus global and nonlocal.
order: 05
aliases: [LEGB, variable scope]
related: [scope, namespace, global, nonlocal, UnboundLocalError, Closures]
status: reviewed
---
A name created inside a function only exists inside that function. This is intended: functions can use names like `total` or `i` without clashing with the rest of your program.

```python
def make_total():
    total = 10
    return total

print(make_total())
print(total)
```

```output
10
Traceback (most recent call last):
  File "<string>", line 5, in <module>
NameError: name 'total' is not defined
```

## LEGB: how Python finds a name

When you use a name, Python looks for where it was assigned in these four places, in order, and uses the first one it finds:

1. **L**ocal: inside the current function.
2. **E**nclosing: inside any function that contains this one.
3. **G**lobal: at the top level of the module (file).
4. **B**uilt-in: names like `print` and `len`.

```python
x = "global"

def outer():
    x = "enclosing"
    def inner():
        print(x)
    inner()

outer()
print(x)
```

```output
enclosing
global
```

This also explains a classic bug: naming a variable `list` or `str` makes the global name win over the built-in, so `list(...)` stops working.

## Reading is fine; assigning makes it local

A function can **read** a global name. But if it **assigns** to a name anywhere in its body, that name is local for the whole function, which leads to [[UnboundLocalError]]:

```python
count = 0

def bump():
    count = count + 1

bump()
```

```output
Traceback (most recent call last):
  File "<string>", line 6, in <module>
  File "<string>", line 4, in bump
UnboundLocalError: cannot access local variable 'count' where it is not associated with a value
```

When the function only reads the name and never assigns to it, Python finds the global one and it works:

```python
count = 5

def show():
    print(count)

show()
```

```output
5
```

## `global` and `nonlocal`

[[global]] and [[nonlocal]] tell Python an assignment refers to the outer variable.

`global count` makes `count += 1` change the module's `count`. Calling `bump()` twice adds 1 twice:

```python
count = 0

def bump():
    global count
    count += 1

bump()
bump()
print(count)
```

```output
2
```

`nonlocal n` does the same for a variable in the enclosing function. Here `counter()` gives back its inner `step` function, and each call to `step` adds 1 to the same `n`:

```python
def counter():
    n = 0
    def step():
        nonlocal n
        n += 1
        return n
    return step

tick = counter()
print(tick())
print(tick())
print(tick())
```

```output
1
2
3
```

Use them sparingly. Usually it's clearer to pass values in and `return` them out.

## Blocks don't create scopes

Unlike some languages, `if` and `for` blocks don't have their own scope. A loop variable still exists after the loop:

```python
for i in range(3):
    pass
print(i)
```

```output
2
```
