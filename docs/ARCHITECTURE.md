# Architecture

## Current structure
- `index.html`: app shell and page entry point.
- `src/styles/style.css`: shared visual styles.
- `src/scripts/app.js`: application bootstrap and module integration.
- `src/scripts/auth.js`: DEV A-owned authentication demo logic.
- `src/scripts/tasks.js`: DEV B-owned task operations.
- `tests/`: Node.js unit tests.
- `scripts/serve.js`: tiny local static server for the exercise.

## Ownership boundaries
- DEV A primarily owns `src/scripts/auth.js` and login-specific UI added in agreed files.
- DEV B primarily owns `src/scripts/tasks.js` and dashboard/task UI added in agreed files.
- `index.html`, `style.css`, and `app.js` are shared integration files. Discuss edits to these before changing them.

## Integration contract
Keep auth and task logic in separate modules. If a module's exported function names or expected data shape must change, tell the other developer and update this document in the same PR.
