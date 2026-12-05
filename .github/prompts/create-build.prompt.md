---
name: create-build
description: Create the build system, executable build and unit tests.
agent: build-engineer
---

**Precondition:** `package.json` and `src/hello.js` exist.

**Actions:** read and apply the skill [build-and-test](../skills/build-and-test/SKILL.md).

**Files:** `tests/hello.test.js`, `scripts/build.js`, `ci.sh`, `ci.bat`, `package-lock.json`.
**Verify:** `cmd.exe /d /c ci.bat` (Windows) or `bash ci.sh` exits with code 0.
**On error:** report `create-build: FAIL — <reason>` and stop.
