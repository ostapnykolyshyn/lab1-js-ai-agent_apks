---
name: check
description: Verify structure, build, tests and workflow without changing the project.
agent: build-engineer
---

**Read-only:** do not edit any file and do not fix anything, even if the user confirms; only name the command that would fix it. Ignored outputs (`node_modules/`, `build/`) are allowed.

**Checks:**
1. `structure`: exist `.github/agents/build-engineer.agent.md`, 3 `SKILL.md`, 6 prompt files, `package.json`, `package-lock.json`, `src/hello.js`, `tests/hello.test.js`, `scripts/build.js`, `ci.sh`, `ci.bat`, `.github/workflows/ci.yml`.
2. `build-test`: run `cmd.exe /d /c ci.bat` (Windows) or `bash ci.sh`; `BasicAddition` passes, executable prints `Hello, World!`.
3. `yaml`: `npx --yes js-yaml@4 .github/workflows/ci.yml`.
4. `matrix`: `ci.yml` contains `ubuntu-latest`, `windows-latest`, `macos-latest` and calls `ci.sh` and `ci.bat`.
5. `git`: `git ls-files` shows nothing from `build/` or `node_modules/` and no `.env`.

**Output:** one `OK`/`FAIL` line per check, then `check: PASS` only if all are OK, otherwise `check: FAIL`.
