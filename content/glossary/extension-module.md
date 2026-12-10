---
title: extension module
summary: A module written in C (or another compiled language) that Python can import.
aliases: [extension modules, C extension]
related: [module]
status: draft
---
An **extension module** is compiled code, usually C, C++ or Rust, packaged so Python can `import` it like a normal module. They're used for speed and for talking to existing libraries. Much of NumPy is extension modules, and so are parts of the standard library like `math`.

You use them exactly like Python modules. You'll only notice the difference in a [[traceback]], which can't show their source code.
