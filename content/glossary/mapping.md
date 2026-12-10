---
title: mapping
summary: A collection that looks values up by key instead of position. dict is the main one.
aliases: [mappings]
related: [dict, hashable, sequence]
status: draft
---
A **mapping** connects keys to values: give it a key, and you get back the value. `dict` is the built-in mapping. `defaultdict`, `Counter` and `OrderedDict` are mappings too.

Mappings support `m[key]`, `key in m`, `len(m)`, and `.keys()`, `.values()`, `.items()`.

```python
from collections.abc import Mapping
from collections import Counter
print(isinstance({}, Mapping), isinstance(Counter(), Mapping), isinstance([], Mapping))
```

```output
True True False
```

Keys must be hashable. A sequence is different: it looks items up by integer position.
