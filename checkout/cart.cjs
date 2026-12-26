// cart.cjs
"use strict";

exports.total = (price, qty, percent) => {
  if (!Number.isSafeInteger(price) || price < 0 || price > 1_000_000) {
    throw new RangeError("price must be a safe integer from 0 to 1000000");
  }

  if (!Number.isSafeInteger(qty) || qty < 1 || qty > 100) {
    throw new RangeError("qty must be a safe integer from 1 to 100");
  }

  if (!Number.isSafeInteger(percent) || percent < 0 || percent > 100) {
    throw new RangeError("percent must be a safe integer from 0 to 100");
  }

  const subtotal = price * qty;
  return Math.floor((subtotal * (100 - percent) + 50) / 100);
};
