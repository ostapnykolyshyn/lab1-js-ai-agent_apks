---
name: create-project
description: Create the initial Hello World project.
agent: build-engineer
---

**Precondition:** `node --version` is 26 or newer.

**Actions:** read and apply the skill [project-scaffold](../skills/project-scaffold/SKILL.md).

**Files:** `package.json`, `src/hello.js`.
**Verify:** `npm start --silent` prints `Hello, World!`.
**On error:** report `create-project: FAIL — <reason>` and stop.
