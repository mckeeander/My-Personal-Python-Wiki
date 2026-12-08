---
title: type hint
summary: An annotation like x: int or -> str that documents the expected type. Python doesn't enforce it.
aliases: [type hints, annotation, annotations, type annotation]
related: [type, function, dataclass]
status: draft
---
A **type hint** labels what type a variable, parameter or return value should be.

```python
def repeat(text: str, times: int = 2) -> str:
    return text * times

print(repeat("ab"))
print(repeat.__annotations__)
```

```output
abab
{'text': <class 'str'>, 'times': <class 'int'>, 'return': <class 'str'>}
```

Python itself **ignores** hints at runtime: `repeat(3, 2)` would run and return `6`. Their value is in tools: editors use them for autocomplete and warnings, and checkers like mypy catch type mistakes before you run the code.

Common forms: `list[int]`, `dict[str, float]`, `int | None`, `tuple[int, ...]`. Dataclasses use hints to know their fields.
