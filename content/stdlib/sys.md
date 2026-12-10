---
title: sys
summary: Facts about the running Python and ways to control it: command-line arguments, version, exiting, the import path.
signature: import sys
related: [os, Modules, Virtual environments, print()]
order: 11
status: draft
---
`sys` is about **Python itself** while your program runs: how it was started, which version it is, where it looks for modules, and how to stop it. ([[os]] is about the operating system around it.)

### sys.argv

The words typed after `python` on the command line, as a list of strings. `sys.argv[0]` is the script's own name.

```python norun
# greet.py
import sys

print(sys.argv)
name = sys.argv[1] if len(sys.argv) > 1 else "stranger"
print(f"hello {name}")
```

Running `python greet.py Ana` prints:

```text
['greet.py', 'Ana']
hello Ana
```

For more than one or two arguments, use the `argparse` module. It builds proper options and `--help` for you.

### sys.exit()

Stops the program. `sys.exit()` or `sys.exit(0)` means it finished fine. Any other number means something went wrong. A string is printed to the error output and counts as a failure.

```python
import sys

print("checking...")
sys.exit("config file missing")
print("never printed")
```

```output
checking...
config file missing
```

It works by raising `SystemExit`, so `finally` blocks and `with` blocks still clean up on the way out.

### sys.version_info

The running Python's version, as a tuple you can compare. Use it to check for a feature you need.

```python
import sys

print(sys.version_info[:2])
print(sys.version_info >= (3, 10))
```

```output
(3, ...)
True
```

`sys.version` is the same information as a longer string.

### sys.path

The list of folders Python searches, in order, when you `import` something. The first match wins. That's why naming your own file `random.py` hides the real [[random]] module.

```python
import sys

print(type(sys.path).__name__, len(sys.path) > 0)
```

```output
list True
```

### sys.stderr

The **error output**. It shows in the terminal like normal output, but it's a separate stream, so error messages still appear when normal output is sent to a file. `sys.stdout` is the normal output that [[print()]] uses. `sys.stdin` is the input.

```python
import sys

print("result: 42")
print("warning: using defaults", file=sys.stderr)
```

```output
result: 42
```

The warning isn't in the output above, because it went to the error stream.

### sys.getrecursionlimit()

How deep function calls may nest before Python raises [[RecursionError]]. The default is 1000.

```python
import sys

print(sys.getrecursionlimit())
```

```output
1000
```

### sys.getsizeof()

Roughly how many bytes an object takes in memory. The exact numbers vary between Python versions and computers, so compare them instead of memorising them.

```python
import sys

print(sys.getsizeof(list(range(1000))) > sys.getsizeof([]))
print(sys.getsizeof(range(1000)) == sys.getsizeof(range(10)))
```

```output
True
True
```

A [[range]] is the same small size whatever its length, because it works out its numbers when asked instead of storing them.

### sys.platform

Which operating system you're on: `"linux"`, `"darwin"` (macOS) or `"win32"` (Windows, even 64-bit).

```python
import sys

print(sys.platform in {"linux", "darwin", "win32"})
```

```output
True
```

If you press **run** on this one, you'll get `False`. The Python running in your browser reports `"emscripten"`, the platform for code compiled to WebAssembly.
