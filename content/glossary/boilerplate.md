---
title: boilerplate
summary: Repetitive code you have to write every time, that doesn't say anything new.
related: [dataclass]
status: draft
---
**Boilerplate** is code that's the same every time you write it, like an `__init__` that only copies arguments onto `self`. Python has tools to cut it down: [[dataclass]] writes `__init__`, `__repr__` and `__eq__` for you, and [[Context managers|with blocks]] replace `try`/`finally` clean-up code.
