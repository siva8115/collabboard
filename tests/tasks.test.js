import test from "node:test";
import assert from "node:assert/strict";
import { createTask } from "../src/scripts/tasks.js";

test("createTask trims the title and starts in todo", () => {
  const task = createTask("  Review PR  ");
  assert.equal(task.title, "Review PR");
  assert.equal(task.status, "todo");
  assert.ok(task.id);
});

test("createTask rejects an empty title", () => {
  assert.throws(() => createTask("  "), /Task title is required/);
});
