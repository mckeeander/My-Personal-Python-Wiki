---
title: backward compatibility
summary: When a new version still runs code written for older versions.
aliases: [backwards compatibility, backward compatible]
related: [deprecated]
status: draft
---
A change is **backward compatible** when old code keeps working after it. Python tries hard to keep this between minor versions (3.12 to 3.13), so most features are [[deprecated]] for a few versions before they're removed.

The big exception was Python 3.0 in 2008, which broke compatibility with Python 2 on purpose to fix old design mistakes.
