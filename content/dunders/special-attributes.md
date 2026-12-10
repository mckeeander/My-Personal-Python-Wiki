---
title: Special attributes
summary: __dict__, __name__, __doc__, __class__, __module__, __mro__ and others: the information Python stores on objects.
order: 11
aliases: [__dict__, __name__, __doc__, __class__, __module__, __mro__, __file__, __all__]
related: [dunder, Modules & imports, Inheritance, docstring, vars()]
status: draft
---
These aren't methods you write. They're attributes Python fills in for you. They're useful for exploring objects in the REPL.

### object.__dict__

An instance's attributes, as a dict. [[vars()]] returns the same thing:

```python
class Pet:
    kind = "animal"
    def __init__(self, name):
        self.name = name

p = Pet("Rex")
print(p.__dict__, vars(p))
print("kind" in p.__dict__, "kind" in Pet.__dict__)
```

```output
{'name': 'Rex'} {'name': 'Rex'}
False True
```

`kind` is stored on the class, not the instance. That's how class attributes are shared.

### object.__class__

The object's class. It's the same as [[type()]] for most objects:

```python
print((5).__class__, "hi".__class__.__name__, type([]) is [].__class__)
```

```output
<class 'int'> str True
```

### object.__name__

The name a function, class or module was defined with:

```python
import math

def greet():
    pass

f = greet
print(f.__name__, int.__name__, math.__name__)
```

```output
greet int math
```

For modules, `__name__` is `"__main__"` when the file is run directly, which is the idea behind `if __name__ == "__main__":` (see [[Modules & imports]]).

### object.__doc__

The [[docstring]], or `None` if there isn't one:

```python
def area(w, h):
    """Return the area of a rectangle."""
    return w * h

print(area.__doc__)
print(len.__doc__.splitlines()[0])
```

```output
Return the area of a rectangle.
Return the number of items in a container.
```

### object.__module__

The name of the module a class or function was defined in:

```python
from collections import OrderedDict
import json
print(OrderedDict.__module__, json.dumps.__module__)
```

```output
collections json
```

### object.__mro__

A class's *method resolution order*: the classes Python searches, in order, to find an attribute. See also `__bases__` (direct parents) and `__subclasses__()`:

```python
print([c.__name__ for c in bool.__mro__])
print([c.__name__ for c in KeyError.__mro__])
```

```output
['bool', 'int', 'object']
['KeyError', 'LookupError', 'Exception', 'BaseException', 'object']
```

### object.__qualname__

The full dotted name, including the class or function something is nested in:

```python
class Shop:
    class Item:
        def price(self):
            pass

print(Shop.Item.price.__name__, Shop.Item.price.__qualname__)
```

```output
price Shop.Item.price
```

### object.__file__

For modules, the path of the file it was loaded from. It's useful for finding where a library is installed:

```python
import json
print(json.__file__.endswith("__init__.py"))
```

```output
True
```

### object.__all__

A list a module can define to say which names `from module import *` exports. It also documents the module's public names.
