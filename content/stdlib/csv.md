---
title: csv
summary: Read and write spreadsheet-style CSV files row by row, as lists or as dicts.
signature: import csv
aliases: [CSV]
related: [Files, json, pathlib, with]
order: 15
status: draft
---
A **CSV** file ("comma-separated values") is a table saved as plain text: one row per line, with commas between the columns. Spreadsheets can open and save it, so it's a common way to move data around.

Why not just `line.split(",")`? Because a value can itself contain a comma or a quote, and then CSV wraps it in quotes. The `csv` module handles those rules for you.

> **Always open CSV files with `newline=""`.** The module handles line endings itself. Without it, you can get blank lines between rows on Windows.

### csv.reader

Reads a CSV file as one list of strings per row.

```python
import csv

with open("pets.csv", "w", newline="") as f:
    f.write("name,kind,age\nRex,dog,4\nTom,cat,7\n")

with open("pets.csv", newline="") as f:
    for row in csv.reader(f):
        print(row)
```

```output
['name', 'kind', 'age']
['Rex', 'dog', '4']
['Tom', 'cat', '7']
```

Every value comes back as a **string**, even `4`. Convert it yourself (`int(row[2])`) before doing maths.

### csv.DictReader

Uses the first row as headings and gives each later row as a dict, so you write `row["age"]` instead of remembering that age is column 2.

```python
import csv

with open("pets.csv", "w", newline="") as f:
    f.write("name,kind,age\nRex,dog,4\nTom,cat,7\n")

with open("pets.csv", newline="") as f:
    for row in csv.DictReader(f):
        print(row["name"], int(row["age"]) + 1)
```

```output
Rex 5
Tom 8
```

### csv.writer

Writes rows from lists. Values with commas or quotes are quoted for you.

```python
import csv

rows = [["city", "note"], ["Paris", "has, a comma"], ["Rome", 'say "ciao"']]
with open("cities.csv", "w", newline="") as f:
    csv.writer(f).writerows(rows)

print(open("cities.csv").read(), end="")
```

```output
city,note
Paris,"has, a comma"
Rome,"say ""ciao"""
```

Inside quotes, a quote mark is written twice: that's the CSV rule, not a bug.

### csv.DictWriter

Writes rows from dicts. You give the column order with `fieldnames`, and `writeheader()` writes the heading row.

```python
import csv

people = [{"name": "Ana", "age": 31}, {"name": "Ben", "age": 27}]
with open("people.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "age"])
    writer.writeheader()
    writer.writerows(people)

print(open("people.csv").read(), end="")
```

```output
name,age
Ana,31
Ben,27
```

## Other separators

Not every "CSV" uses commas. Pass `delimiter` for semicolons or tabs. `io.StringIO` lets you try things on a string without a file.

```python
import csv
import io

text = "a;b\n1;2\n"
print(list(csv.reader(io.StringIO(text), delimiter=";")))
```

```output
[['a', 'b'], ['1', '2']]
```
