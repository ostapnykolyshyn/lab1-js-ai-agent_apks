---
name: project-scaffold
description: Create the minimal JavaScript Hello World project. Use when source files or package.json are missing.
---

# project-scaffold

## Inputs
Language `JavaScript` (CommonJS), project name `hello`.

## Outputs
1. `package.json`: `name` "hello", `version` "1.0.0", `private` true, `engines.node` ">=26", `scripts.start` = `node src/hello.js`.
2. `src/hello.js`, a single self-contained file (it is embedded into the executable, so no local `require`):
   - `greet()` returns `"Hello, World!"`;
   - `add(a, b)` returns `a + b`;
   - `if (require.main === module)` prints `greet()`;
   - `module.exports = { greet, add }`.
3. Directories `src/`, `tests/`, `scripts/`.

`README.md` and `.gitignore` already exist: only check that `.gitignore` lists `node_modules/` and `build/`.

## Example
Input: `name=hello, language=JavaScript` → `npm start` prints `Hello, World!`.

## Verify
`npm start --silent` prints exactly `Hello, World!`.

## Typical error
`node: command not found` or Node older than 26 → stop, ask the user to install Node.js 26.
