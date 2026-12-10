---
title: serialization
summary: Turning objects into text or bytes so they can be saved or sent, and back again.
aliases: [serialize, serialisation, deserialization, pickle]
related: [json]
status: draft
---
**Serialization** turns Python objects into a format that can be written to a file or sent over a network. Turning it back is *deserialization*. [[json]] is the most common format: `json.dumps()` serializes and `json.loads()` deserializes.

```python
import json
text = json.dumps({"name": "Ana", "scores": [9, 7]})
print(text)
print(json.loads(text)["scores"])
```

```output
{"name": "Ana", "scores": [9, 7]}
[9, 7]
```

The `pickle` module can serialize almost any Python object, but never unpickle data from a source you don't trust.
