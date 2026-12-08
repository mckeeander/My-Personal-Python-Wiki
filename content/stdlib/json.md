---
title: json
summary: Turn Python dicts and lists into JSON text and back: the format most web APIs and config files use.
signature: import json
aliases: [JSON]
related: [dict, list, Files, csv, pathlib]
order: 06
status: draft
---
**JSON** is a text format for data. It looks almost like Python dicts and lists, which is why it's so easy to use from Python. Web APIs send it, many config files are written in it, and it's a simple way to save data to a file.

The module has four main functions. The ones ending in **s** work with **s**trings; the others work with files.

| Python | JSON |
|---|---|
| `dict` | object `{...}` |
| `list`, `tuple` | array `[...]` |
| `str` | string (always `"double quotes"`) |
| `int`, `float` | number |
| `True`, `False` | `true`, `false` |
| `None` | `null` |

### json.dumps()

Turns a Python value into a JSON string. `indent` makes it readable; `sort_keys` puts the keys in order.

```python
import json

data = {"name": "Ana", "age": 31, "langs": ["Python", "SQL"], "admin": False, "boss": None}
print(json.dumps(data))
print(json.dumps({"b": 1, "a": 2}, indent=2, sort_keys=True))
```

```output
{"name": "Ana", "age": 31, "langs": ["Python", "SQL"], "admin": false, "boss": null}
{
  "a": 2,
  "b": 1
}
```

### json.loads()

Turns a JSON string into Python values.

```python
import json

text = '{"title": "Dune", "year": 1965, "read": true}'
book = json.loads(text)
print(book["title"], book["year"] + 1, book["read"])
print(type(book))
```

```output
Dune 1966 True
<class 'dict'>
```

### json.dump()

Writes a value as JSON into an open file.

```python
import json

with open("scores.json", "w") as f:
    json.dump({"ana": 12, "ben": 9}, f, indent=2)

print(open("scores.json").read())
```

```output
{
  "ana": 12,
  "ben": 9
}
```

### json.load()

Reads JSON from an open file.

```python
import json

with open("scores.json", "w") as f:
    f.write('{"ana": 12, "ben": 9}')

with open("scores.json") as f:
    scores = json.load(f)
print(scores["ana"] + scores["ben"])
```

```output
21
```

## A round trip isn't always exact

JSON has fewer types than Python. Tuples come back as lists, and dict keys always come back as strings.

```python
import json

print(json.loads(json.dumps({1: (2, 3)})))
```

```output
{'1': [2, 3]}
```

## Things JSON can't hold

Sets, dates and your own objects have no JSON form, so `dumps` refuses them. Convert them first, for example a set to a sorted list.

```python
import json

print(json.dumps(sorted({3, 1, 2})))
json.dumps({1, 2})
```

```output
[1, 2, 3]
Traceback (most recent call last):
  ...
TypeError: Object of type set is not JSON serializable
```

## Broken JSON

Text that isn't valid JSON raises `json.JSONDecodeError` (a kind of [[ValueError]]). A common cause is single quotes, which JSON doesn't allow.

```python
import json

json.loads("{'a': 1}")
```

```output
Traceback (most recent call last):
  ...
json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
```
