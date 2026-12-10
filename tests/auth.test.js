import test from "node:test";
import assert from "node:assert/strict";
import { validateLoginInput } from "../src/scripts/auth.js";

test("login input accepts a valid demo email and password", () => {
  assert.equal(validateLoginInput("dev@example.com", "sample123"), true);
});

test("login input rejects invalid values", () => {
  assert.equal(validateLoginInput("not-an-email", "123"), false);
});
