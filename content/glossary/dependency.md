---
title: dependency
summary: A package your project needs installed in order to run.
aliases: [dependencies]
related: ["Virtual environments & pip", PyPI]
status: draft
---
A **dependency** is outside code your project relies on, like `requests` or `pandas`. You install dependencies with pip, usually inside a [[Virtual environments & pip|virtual environment]], and list them in `requirements.txt` or `pyproject.toml` so others can install the same ones.

Pinning a version (`requests==2.32.3`) stops an update from breaking your code without you knowing.
