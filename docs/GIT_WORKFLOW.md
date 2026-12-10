# Git workflow

## Long-lived branches
- `production`: approved release/live code.
- `staging`: release candidate undergoing QA.
- `development`: shared integration branch.

## Short-lived branches
- `feature/<developer>-<feature>` for new work.
- `fix/<developer>-<issue>` for non-production bug fixes.
- `hotfix/<issue>` for urgent production fixes.

## Standard feature workflow
1. `git switch development`
2. `git pull --ff-only origin development`
3. `git switch -c feature/dev-a-login` (DEV A example) or `feature/dev-b-dashboard` (DEV B example).
4. Make a focused change and run `npm test`.
5. Inspect `git status` and `git diff`.
6. Commit with a meaningful message.
7. Push the feature branch.
8. Open a PR targeting `development`.
9. Request the other developer's review; address feedback.
10. Merge only after required checks and approval pass.

## Updating a feature branch
Use `git fetch origin` followed by `git merge origin/development` while on your feature branch. Resolve conflicts carefully, test, then push. Do not force-push shared branches.

## Release promotion
Open a PR from `development` to `staging`; deploy/test the candidate. After QA sign-off, open a PR from `staging` to `production`. Do not promote untested code.

## Hotfix
Create a hotfix branch from `production`, fix and test it, PR to `production`, then ensure the same fix is brought into `staging` and `development` (normally by merging the updated production branch or a dedicated back-merge PR).

## Safety rules
Never commit directly to protected long-lived branches. Never run `reset --hard`, force-push, or delete branches unless the consequences are understood and the team explicitly agrees.
