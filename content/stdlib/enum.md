---
title: enum
summary: A fixed set of named choices, like colours or statuses, instead of loose strings and numbers.
signature: from enum import Enum, auto
aliases: [Enum, enumeration]
related: [Classes, match, typing, dataclasses]
order: 14
status: draft
---
An **enum** (enumeration) is a type with a fixed set of named values. Instead of passing the string `"draft"` around and hoping nobody types `"Draft"` or `"drafted"`, you write `Status.DRAFT`. A typo then fails right away with an error, and your editor can autocomplete the choices.

### enum.Enum

Make one by writing a class that inherits from `Enum`. Each member has a `name` and a `value`.

```python
from enum import Enum

class Colour(Enum):
    RED = 1
    GREEN = 2
    BLUE = 3

print(Colour.RED, Colour.RED.name, Colour.RED.value)
print(Colour(2), Colour["BLUE"])
print([c.name for c in Colour])
```

```output
Colour.RED RED 1
Colour.GREEN Colour.BLUE
['RED', 'GREEN', 'BLUE']
```

A member isn't equal to its value. This is on purpose: it stops a plain number from being used where a colour was meant. Compare members with `is` or `==`.

```python
from enum import Enum

class Colour(Enum):
    RED = 1
    GREEN = 2

print(Colour.RED == 1, Colour.RED is Colour.RED)
Colour(7)
```

```output
False True
Traceback (most recent call last):
  ...
ValueError: 7 is not a valid Colour
```

### enum.auto()

Picks the values for you when you don't care what they are.

```python
from enum import Enum, auto

class Status(Enum):
    DRAFT = auto()
    REVIEWED = auto()
    MASTERED = auto()

print(list(Status))
```

```output
[<Status.DRAFT: 1>, <Status.REVIEWED: 2>, <Status.MASTERED: 3>]
```

### enum.StrEnum

Members that are also real strings, so you can compare them with strings and use them as strings. With `auto()`, each value is the member's name in lower case. New in Python 3.11.

```python
from enum import StrEnum, auto

class Mode(StrEnum):
    LIGHT = auto()
    DARK = auto()

print(Mode.DARK, Mode.DARK == "dark", Mode.DARK.upper())
```

```output
dark True DARK
```

### enum.IntEnum

Members that are also real integers, so they can be compared and used in maths.

```python
from enum import IntEnum

class Priority(IntEnum):
    LOW = 1
    MEDIUM = 2
    HIGH = 3

print(Priority.HIGH > Priority.LOW, Priority.HIGH + 1)
print(sorted([Priority.HIGH, Priority.LOW, Priority.MEDIUM]))
```

```output
True 4
[<Priority.LOW: 1>, <Priority.MEDIUM: 2>, <Priority.HIGH: 3>]
```

### enum.Flag

Members that can be combined with `|`, like a set of on/off switches. Check for one with `in`.

```python
from enum import Flag, auto

class Perm(Flag):
    READ = auto()
    WRITE = auto()
    RUN = auto()

p = Perm.READ | Perm.WRITE
print(p)
print(Perm.WRITE in p, Perm.RUN in p)
```

```output
Perm.READ|WRITE
True False
```

## Enums and `match`

Enums work well with [[match]]: each `case` names a member.

```python
from enum import Enum

class Light(Enum):
    RED = "stop"
    GREEN = "go"

def action(light):
    match light:
        case Light.RED:
            return "wait"
        case Light.GREEN:
            return "drive"

print(action(Light.GREEN))
```

```output
drive
```
