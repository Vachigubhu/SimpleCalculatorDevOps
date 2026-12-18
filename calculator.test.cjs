const test = require("node:test");
const assert = require("node:assert/strict");
const { add } = require("./calculator.js");

test("adds positive numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("adds a negative and a positive number", () => {
  assert.equal(add(-2, 3), 1);
});

test("adds zeros", () => {
  assert.equal(add(0, 0), 0);
});