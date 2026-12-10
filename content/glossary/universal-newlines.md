---
title: universal newlines
summary: Text mode turning \r\n and \r line endings into \n when reading.
aliases: [line endings, line ending]
related: [text file, csv]
status: draft
---
Windows ends lines with `\r\n`, and Mac and Linux use `\n`. When you read a [[text file]], Python's **universal newlines** mode turns every kind of line ending into `\n`, so your code works the same on every system. When writing, `\n` is turned into the system's own line ending.

```python
print("one\r\ntwo\rthree".splitlines())
```

```output
['one', 'two', 'three']
```

The [[csv]] module handles line endings itself, which is why CSV files are opened with `newline=""`.
