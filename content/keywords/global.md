---
title: global
summary: Lets a function assign to a variable at the module's top level instead of creating a local one.
signature: global name
related: [nonlocal, def, globals()]
status: draft
---
Assigning to a name inside a function creates a **local** variable, even if a global one has the same name. `global name` tells Python "assignments to this name inside the function mean the module-level variable".

```python
count = 0

def increment():
    global count
    count += 1

increment()
increment()
print(count)
```

```output
2
```

## Without it

Reading a global works fine. *Assigning* to it makes the name local for the whole function, so even reading it first fails.

```python
count = 0

def increment():
    count += 1

increment()
```

```output
Traceback (most recent call last):
  File "<string>", line 6, in <module>
  File "<string>", line 4, in increment
UnboundLocalError: cannot access local variable 'count' where it is not associated with a value
```

## Should you use it?

Rarely. Functions that change globals are hard to test and reason about. Usually it's better to pass values in and `return` results out:

```python
def increment(count):
    return count + 1

count = 0
count = increment(count)
print(count)
```

```output
1
```

For variables in an enclosing *function* (not the module), use [[nonlocal]].
