# Testing guide

## Run tests
```bash
npm test
```

The project uses Node.js's built-in test runner; no test framework dependency is required.

## DEV A checks
- Valid demo email and password-length input is accepted.
- Invalid email or too-short password is rejected.
- Login form labels and errors are accessible.
- Login layout works at mobile and desktop widths.

## DEV B checks
- Tasks can be created with trimmed titles.
- Empty task titles are rejected.
- Tasks can be deleted.
- Status can be changed among Todo, In Progress, Completed.
- Search and filters return expected tasks.

## Integration checks
- Login and dashboard navigation work together.
- No duplicate event listeners.
- No browser console errors.
- Layout remains usable on narrow screens.
- `npm test` passes before PR review.
