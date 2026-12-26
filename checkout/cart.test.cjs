"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const cart = require("./cart.cjs");

test("সাধারণ half-up rounding", () => {
  assert.equal(cart.total(1, 1, 50), 1);   // 0.5 → 1
  assert.equal(cart.total(1, 1, 51), 0);   // 0.49 → 0
  assert.equal(cart.total(1, 1, 49), 1);   // 0.51 → 1
  assert.equal(cart.total(5, 1, 10), 5);   // 4.5 → 5
  assert.equal(cart.total(2, 1, 25), 2);   // 1.5 → 2
  assert.equal(cart.total(10, 1, 15), 9);  // 8.5 → 9
  assert.equal(cart.total(3, 1, 49), 2);   // 1.53 → 2
  assert.equal(cart.total(3, 1, 33), 2);   // 2.01 → 2
});

test("বৈধ সীমার দুই প্রান্ত", () => {
  assert.equal(cart.total(0, 1, 0), 0);
  assert.equal(cart.total(0, 100, 100), 0);
  assert.equal(cart.total(1, 1, 0), 1);
  assert.equal(cart.total(1, 100, 0), 100);
  assert.equal(cart.total(1000000, 1, 0), 1000000);
  assert.equal(cart.total(1000000, 100, 0), 100000000);
  assert.equal(cart.total(1000000, 100, 100), 0);
});

test("শূন্য ও পূর্ণ ছাড়", () => {
  assert.equal(cart.total(250, 4, 0), 1000);
  assert.equal(cart.total(999, 7, 0), 6993);
  assert.equal(cart.total(999, 7, 100), 0);
  assert.equal(cart.total(1000000, 1, 100), 0);
});

test("অবৈধ ইনপুটে RangeError", () => {
  const invalid = [
    // price: 0..1000000 এর বাইরে, non-integer, non-number, unsafe
    [-1, 1, 0],
    [1000001, 1, 0],
    [1.5, 1, 0],
    [NaN, 1, 0],
    [Infinity, 1, 0],
    ["5", 1, 0],
    [Number.MAX_SAFE_INTEGER + 1, 1, 0],
    // qty: 1..100 এর বাইরে
    [1, 0, 0],
    [1, 101, 0],
    [1, 1.5, 0],
    // percent: 0..100 এর বাইরে
    [1, 1, -1],
    [1, 1, 101],
    [1, 1, 50.5],
    [1, 1, NaN],
  ];

  for (const [price, qty, percent] of invalid) {
    assert.throws(() => cart.total(price, qty, percent), RangeError);
  }
});
