---
title: token
summary: The smallest piece of code Python reads: a name, number, operator or symbol.
aliases: [tokens, tokenize]
related: [syntax, bytecode]
status: draft
---
Before Python can understand your code, it splits it into **tokens**: names like `total`, numbers like `42`, strings, operators like `+=`, and symbols like `(` and `:`. Then it checks that the tokens follow the [[syntax]] rules.

```python
import io, tokenize
for tok in tokenize.generate_tokens(io.StringIO("x = 1\n").readline):
    print(tokenize.tok_name[tok.type], repr(tok.string))
```

```output
NAME 'x'
OP '='
NUMBER '1'
NEWLINE '\n'
ENDMARKER ''
```
