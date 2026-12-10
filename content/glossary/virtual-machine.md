---
title: virtual machine
summary: The part of the interpreter that runs bytecode, one instruction at a time.
aliases: [VM, Python virtual machine]
related: [bytecode, interpreter]
status: draft
---
After Python compiles your code into [[bytecode]], the **virtual machine** runs it. It's a loop inside the [[interpreter]] that reads each bytecode instruction and does what it says: load a value, add two numbers, call a function.

It's called "virtual" because it's a pretend computer made of software, with its own simple instructions.
