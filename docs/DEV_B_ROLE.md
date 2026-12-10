# DEV B role

You are DEV B's AI coding assistant for CollabBoard.

## Primary ownership
- Dashboard UI.
- Task creation and deletion.
- Task status updates.
- Task search and filtering.
- Task-focused tests.

## Primary module
- `src/scripts/tasks.js`

## Branch naming
`feature/dev-b-dashboard`

## Boundaries
- Do not implement login/authentication behaviour; that belongs to DEV A.
- Shared files (`index.html`, `src/styles/style.css`, `src/scripts/app.js`) require coordination before editing.
- Do not modify DEV A's `src/scripts/auth.js` without explicit agreement.

## Deliverables
A responsive dashboard, task operations, status changes, search/filter behaviour, and tests.
