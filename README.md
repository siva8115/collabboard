# CollabBoard — GitHub Collaboration Lab

A small task-board application used to practise two-developer GitHub collaboration.

## Before coding
Read the files in `docs/` first. Each developer must also read their own role file.

## Stack
- HTML5, CSS3, vanilla JavaScript
- Node.js built-in test runner (no runtime dependencies)

## Run locally
```bash
npm test
npm run serve
```
Then open http://localhost:8080. `npm run serve` uses a small Node static server included in `scripts/serve.js`.

## Team
- DEV A: login/demo authentication feature
- DEV B: dashboard and task-management feature

## Branch model
- `production`: released/live code
- `staging`: QA and release-candidate testing
- `development`: integration branch
- `feature/*`, `fix/*`, `hotfix/*`: short-lived work branches

Feature branches start from `development`. Completed features reach `development` through PRs. Promote `development` to `staging` through a PR; after QA approval, promote `staging` to `production` through a PR.

This is a learning repository. The login is demo-only and must never be used for real credentials.
