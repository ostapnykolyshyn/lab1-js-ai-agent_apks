---
name: build-and-test
description: Configure npm scripts, Jest unit tests and a native executable build. Use after project-scaffold.
---

# build-and-test

## Inputs
`package.json`, `src/hello.js`.

## Outputs
1. `package.json`: `devDependencies.jest` "^30.0.0", `scripts.test` = `jest`, `scripts.build` = `node scripts/build.js`.
2. `tests/hello.test.js`:
   - test named `BasicAddition`: `add(2, 3)` equals `5`;
   - test named `Greeting`: `greet()` equals `"Hello, World!"`.
3. `scripts/build.js` (only built-in modules), builds a Node single executable application:
   - create `build/`;
   - output is `build/hello.exe` if `process.platform === 'win32'`, else `build/hello`;
   - write `build/sea-config.json`: `{ "main": "src/hello.js", "output": <output>, "disableExperimentalSEAWarning": true }`;
   - run `process.execPath --build-sea build/sea-config.json` with `execFileSync`, `stdio: 'inherit'`;
   - on `darwin` also run `codesign --sign - <output>`;
   - run the executable, throw if trimmed stdout is not `Hello, World!`, then print it.
4. `ci.sh`: bash, `set -euo pipefail`, `cd "$(dirname "$0")"`, then `npm ci`, `npm test`, `npm run build`.
5. `ci.bat`: `@echo off`, `cd /d "%~dp0"`, then `call npm ci`, `call npm test`, `call npm run build`, each followed by `|| exit /b 1`.
6. `package-lock.json`: create once with `npm install --no-audit --no-fund`.

## Example
Input: scaffolded project → `bash ci.sh` or `ci.bat` ends with exit code 0.

## Verify
Run `ci.bat` on Windows, `bash ci.sh` elsewhere. Expect 2 passed tests and `Hello, World!`.

## Typical errors
- `bad option: --build-sea` → Node is too old; stop and ask for Node.js 26.
- Test fails → fix `src/`, never weaken the assertion.
