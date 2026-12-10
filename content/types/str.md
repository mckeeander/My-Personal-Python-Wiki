---
title: str
summary: Text: an immutable sequence of Unicode characters, written in quotes.
aliases: [string, strings]
related: [str(), repr(), format(), bytes, f-string]
order: 5
status: draft
---
A `str` holds text. Single and double quotes work the same. Triple quotes let a string run over several lines.

```python
a = 'single'
b = "double"
c = """three
lines"""
print(a, b)
print(c)
print(len("héllo"))
```

```output
single double
three
lines
5
```

## Indexing and slicing

Strings are sequences, so you can use indexes, slices, `len`, `in` and loops on them.

```python
s = "python"
print(s[0], s[-1], s[1:4], s[::-1])
print("th" in s)
```

```output
p n yth nohtyp
True
```

## Strings are immutable

You can't change a character in place. Methods return a **new** string instead.

```python
s = "cat"
print(s.upper(), s)
s = "b" + s[1:]
print(s)
```

```output
CAT cat
bat
```

## Methods

Strings have 47 methods. Since strings are immutable, none of them change the string. They all return something new.

## Changing case

### str.upper()

Returns a copy with every letter in upper case.

```python
print("Hello, World".upper())
```

```output
HELLO, WORLD
```

### str.lower()

Returns a copy with every letter in lower case.

```python
print("Hello, World".lower())
```

```output
hello, world
```

### str.casefold()

Like `lower()`, but more thorough, so case-insensitive comparisons work across languages. Use it for comparing and `lower()` for displaying.

```python
print("Straße".lower(), "Straße".casefold())
print("STRASSE".casefold() == "Straße".casefold())
```

```output
straße strasse
True
```

### str.capitalize()

Upper-cases the first character and lower-cases the rest.

```python
print("hELLO wORLD".capitalize())
```

```output
Hello world
```

### str.title()

Capitalises the first letter of every word. It treats an apostrophe as a word break, which can look odd.

```python
print("the lord of the rings".title())
print("they're".title())
```

```output
The Lord Of The Rings
They'Re
```

### str.swapcase()

Flips upper case to lower and lower to upper.

```python
print("Hello World".swapcase())
```

```output
hELLO wORLD
```

## Searching

### str.find()

`find(sub, start=0, end=len)` returns the index where `sub` first appears, or `-1` if it doesn't.

```python
s = "banana"
print(s.find("an"), s.find("an", 2), s.find("x"))
```

```output
1 3 -1
```

### str.rfind()

Like `find()`, but searches from the right and returns the **last** match.

```python
print("banana".rfind("an"))
```

```output
3
```

### str.index()

Like `find()`, but raises `ValueError` instead of returning `-1`. Use it when a missing substring means something went wrong.

```python
print("banana".index("n"))
"banana".index("x")
```

```output
2
Traceback (most recent call last):
  File "<string>", line 2, in <module>
ValueError: substring not found
```

### str.rindex()

Like `rfind()`, but raises `ValueError` when there's no match.

```python
print("banana".rindex("a"))
```

```output
5
```

### str.count()

`count(sub, start=0, end=len)` returns how many non-overlapping times `sub` appears.

```python
print("banana".count("a"), "banana".count("ana"), "aaaa".count("aa"))
```

```output
3 1 2
```

### str.startswith()

`startswith(prefix)` returns `True` if the string begins with `prefix`. To check several prefixes at once, pass a tuple.

```python
name = "report.pdf"
print(name.startswith("rep"), name.startswith(("img", "doc")))
```

```output
True False
```

### str.endswith()

`endswith(suffix)` returns `True` if the string ends with `suffix` (or any suffix in a tuple).

```python
print("photo.JPG".lower().endswith((".jpg", ".png")))
```

```output
True
```

## Checking what's inside

These return `True` only if the string is non-empty and **every** character passes.

### str.isalpha()

All letters (any alphabet).

```python
print("hello".isalpha(), "héllo".isalpha(), "hi there".isalpha())
```

```output
True True False
```

### str.isdigit()

All digits, including superscripts like `²`.

```python
print("2026".isdigit(), "2²".isdigit(), "-5".isdigit(), "3.5".isdigit())
```

```output
True True False False
```

`-5` and `3.5` fail because `-` and `.` aren't digits. To check whether a string is a number, try `float(s)` inside `try`.

### str.isdecimal()

Only the characters 0-9 (and the same digits in other scripts). It's the strictest of the three number checks, so use it before calling `int()`.

```python
print("42".isdecimal(), "2²".isdecimal())
```

```output
True False
```

### str.isnumeric()

The loosest number check: digits, plus things like fractions and Roman numerals.

```python
print("½".isnumeric(), "½".isdigit(), "Ⅻ".isnumeric())
```

```output
True False True
```

### str.isalnum()

All letters or digits.

```python
print("abc123".isalnum(), "abc_123".isalnum())
```

```output
True False
```

### str.isspace()

All whitespace (spaces, tabs, newlines).

```python
print("  \t\n".isspace(), "".isspace())
```

```output
True False
```

### str.islower()

Has at least one letter, and all its letters are lower case.

```python
print("hello 42".islower(), "Hello".islower(), "42".islower())
```

```output
True False False
```

### str.isupper()

Has at least one letter, and all its letters are upper case.

```python
print("NASA".isupper(), "NASA rocks".isupper())
```

```output
True False
```

### str.istitle()

Every word starts with a capital followed by lower-case letters.

```python
print("Hello World".istitle(), "Hello world".istitle())
```

```output
True False
```

### str.isascii()

Every character is plain ASCII (code points 0-127). Unlike the other checks, it returns `True` for an empty string.

```python
print("hello".isascii(), "café".isascii(), "".isascii())
```

```output
True False True
```

### str.isidentifier()

Checks whether the string is a valid Python name. Keywords pass this check too, so use `keyword.iskeyword()` as well.

```python
print("total_2".isidentifier(), "2total".isidentifier(), "for".isidentifier())
```

```output
True False True
```

### str.isprintable()

No invisible control characters like `\n` or `\t`.

```python
print("hi there".isprintable(), "hi\n".isprintable())
```

```output
True False
```

## Splitting and joining

### str.split()

`split(sep=None, maxsplit=-1)` breaks the string into a list. With no `sep`, it splits on any run of whitespace and drops empty pieces.

```python
print("  the quick  brown fox ".split())
print("a,b,,c".split(","))
print("k=v=w".split("=", 1))
```

```output
['the', 'quick', 'brown', 'fox']
['a', 'b', '', 'c']
['k', 'v=w']
```

With an explicit `sep`, empty pieces are kept.

### str.rsplit()

Like `split()`, but `maxsplit` counts from the right.

```python
print("archive.tar.gz".rsplit(".", 1))
```

```output
['archive.tar', 'gz']
```

### str.splitlines()

Splits on line breaks (`\n`, `\r\n` and others) and drops them. Pass `keepends=True` to keep them.

```python
text = "line one\nline two\r\nline three"
print(text.splitlines())
```

```output
['line one', 'line two', 'line three']
```

### str.partition()

`partition(sep)` splits at the **first** `sep` into exactly three parts: before, the separator, and after. It never raises.

```python
print("key=value=more".partition("="))
print("no separator".partition("="))
```

```output
('key', '=', 'value=more')
('no separator', '', '')
```

### str.rpartition()

Like `partition()`, but splits at the **last** `sep`.

```python
print("path/to/file.txt".rpartition("/"))
```

```output
('path/to', '/', 'file.txt')
```

### str.join()

`sep.join(iterable)` joins strings with `sep` between them. It's called on the **separator**, not the list. Every item must already be a string.

```python
print(", ".join(["apple", "fig", "kiwi"]))
print("".join(reversed("stressed")))
print("-".join(str(n) for n in [2026, 12, 25]))
```

```output
apple, fig, kiwi
desserts
2026-12-25
```

## Trimming and padding

### str.strip()

Removes whitespace from both ends. When you pass characters, it removes those instead (any of them, in any order).

```python
print(repr("  hi there \n".strip()))
print("xx--hello--xx".strip("x-"))
```

```output
'hi there'
hello
```

### str.lstrip()

Like `strip()`, but only from the left (start).

```python
print(repr("   indented".lstrip()))
```

```output
'indented'
```

### str.rstrip()

Like `strip()`, but only from the right (end). It's often used to remove a trailing newline.

```python
print(repr("line\n".rstrip()))
```

```output
'line'
```

### str.removeprefix()

Removes an exact prefix if it's there (3.9+). Unlike `lstrip()`, it treats the argument as one whole string, not a set of characters.

```python
print("unhappy".removeprefix("un"))
print("unhappy".lstrip("un"))
```

```output
happy
happy
```

```python
print("nuance".removeprefix("un"), "nuance".lstrip("un"))
```

```output
nuance ance
```

`lstrip("un")` removed every leading `u` and `n`. `removeprefix` is almost always what you want.

### str.removesuffix()

Removes an exact suffix if it's there (3.9+).

```python
print("report.txt".removesuffix(".txt"))
```

```output
report
```

### str.center()

`center(width, fillchar=" ")` pads both sides to `width`.

```python
print("[" + "hi".center(8) + "]")
print("menu".center(12, "*"))
```

```output
[   hi   ]
****menu****
```

### str.ljust()

Pads on the right, so the text sits on the left. Useful for lining up columns.

```python
for item, price in [("fig", 1.5), ("watermelon", 4)]:
    print(item.ljust(12) + str(price))
```

```output
fig         1.5
watermelon  4
```

### str.rjust()

Pads on the left, so the text sits on the right.

```python
print("42".rjust(6, "."))
```

```output
....42
```

### str.zfill()

Pads with zeros on the left, keeping a `+`/`-` sign in front.

```python
print("7".zfill(3), "-7".zfill(4))
```

```output
007 -007
```

### str.expandtabs()

Replaces tab characters with spaces, aligned to columns every `tabsize` characters (default 8).

```python
print("a\tbc\td".expandtabs(4))
```

```output
a   bc  d
```

## Replacing and translating

### str.replace()

`replace(old, new, count=-1)` swaps every `old` for `new` (or only the first `count`).

```python
print("I like cats. cats are great.".replace("cats", "dogs"))
print("a-b-c".replace("-", "", 1))
```

```output
I like dogs. dogs are great.
ab-c
```

### str.maketrans()

A static method that builds a translation table for `translate()`. Give it two strings of the same length to map each character to another. An optional third string lists characters to delete.

```python
table = str.maketrans("ae", "43", "!")
print(table)
```

```output
{97: 52, 101: 51, 33: None}
```

The table maps code points (from `ord()`) to their replacements.

### str.translate()

Applies a `maketrans()` table, changing many characters in one pass.

```python
table = str.maketrans("ae", "43", "!")
print("leet speak!".translate(table))
```

```output
l33t sp34k
```

## Formatting and encoding

### str.format()

Fills `{}` placeholders with arguments. f-strings have mostly replaced it. It's still useful when the template is stored separately from the values.

```python
template = "{name} is {age} years old"
print(template.format(name="Ana", age=31))
print("{:>6.2f}|".format(3.14159))
```

```output
Ana is 31 years old
  3.14|
```

### str.format_map()

Like `format()`, but takes a mapping directly.

```python
person = {"name": "Ben", "age": 27}
print("{name} ({age})".format_map(person))
```

```output
Ben (27)
```

### str.encode()

Turns text into bytes with an encoding (UTF-8 by default). [[bytes.decode()]] turns it back.

```python
print("café".encode())
print("café".encode("ascii", errors="replace"))
```

```output
b'caf\xc3\xa9'
b'caf?'
```

## f-strings

Put `f` before the quotes and write expressions inside `{}`.

```python
name, price = "fig", 1.5
print(f"{name.title()} costs ${price:.2f}")
```

```output
Fig costs $1.50
```

## Escapes and raw strings

`\n` is a newline, `\t` is a tab, and `\\` is a backslash. An `r` before the quotes turns escapes off, which helps with Windows paths and regular expressions.

```python
print("a\tb")
print(r"C:\new\folder")
```

```output
a	b
C:\new\folder
```
