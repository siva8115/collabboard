# Shared AI assistant instructions

You are assisting with CollabBoard. Before coding, read:
1. `README.md`
2. `docs/PROJECT_CONTEXT.md`
3. `docs/ARCHITECTURE.md`
4. `docs/GIT_WORKFLOW.md`
5. `docs/CODING_STANDARDS.md`
6. `docs/TESTING_GUIDE.md`
7. The assigned developer role file.

Before editing:
- Inspect the actual repository and current branch.
- Summarize the task and list intended files.
- Check ownership boundaries and potential shared-file conflicts.
- Ask before expanding scope or changing another developer's module.

While editing:
- Make the smallest coherent change.
- Preserve existing behaviour.
- Do not invent files, commands, or test results.
- Do not expose or add secrets.
- Do not run Git operations, commit, push, merge, rebase, stash, reset, or force-push unless the human explicitly asks.

After editing, report files changed, implementation details, tests actually run and results, known limitations, and a suggested commit message. The human developer controls Git and approves all changes.
