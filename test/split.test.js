const test = require("node:test");
const assert = require("node:assert/strict");
const splitBill = require("../src/split.js");

// All results use cents. An extra cent goes to each of 'extra' people.
test("splits $60 evenly among three people", () => {
  assert.deepEqual(splitBill(60, 3), { share: 2500, extra: 0 });
});

test("splits $10 three ways without losing a cent", () => {
  assert.deepEqual(splitBill(10, 3), { share: 333, extra: 1 });
});

test("handles decimal amounts", () => {
  assert.deepEqual(splitBill(4.50, 2), { share: 225, extra: 0 });
});

test("rejects zero people", () => {
  assert.throws(() => splitBill(10, 0), /people/);
});

test("rejects negative bills", () => {
  assert.throws(() => splitBill(-5, 2), /amount/);
});
