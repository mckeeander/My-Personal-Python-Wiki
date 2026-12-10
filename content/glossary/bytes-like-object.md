---
title: bytes-like object
summary: Any object that holds raw bytes: bytes, bytearray or memoryview.
related: [bytes, bytearray()]
status: draft
---
A **bytes-like object** is anything Python can treat as a block of raw bytes. [[bytes]], [[bytearray()]] and [[memoryview()]] all count. Functions that work with binary data, like writing to a binary file, accept any of them.

The error `a bytes-like object is required, not 'str'` means you passed text where bytes were needed. Call `.encode()` on the string first.
