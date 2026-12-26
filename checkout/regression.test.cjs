const test = require("node:test");
const assert = require("node:assert/strict");
const { total } = require("./cart.cjs");

test("regression: rounds once on subtotal rather than per unit", () => {
  const baseline = (p, q, d) => Math.round((p * (100 - d)) / 100) * q;

  // 1 cent x 3 at 50% discount: baseline gives 3, correct subtotal rounding gives 2
  assert.equal(baseline(1, 3, 50), 3);
  assert.equal(total(1, 3, 50), 2);
});
