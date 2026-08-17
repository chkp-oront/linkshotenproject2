---
description: This file describes the data fetching code style for the project.
applyTo: **/*.ts, **/*.js
---
Provied data fetching should be done using the `fetch` API with the following options:
- `cache: "no-store"` to ensure that the data is always fresh and not cached 
