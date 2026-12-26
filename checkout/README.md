# Checkout discount calculator

Run from the repository root with Node.js 20 or later.

    node --test checkout/cart.test.cjs checkout/regression.test.cjs
    node -e "console.log(require('./checkout/cart.cjs').total(8000, 3, 15))"

The example returns 20400 cents. total(price, qty, percent) accepts integer unit prices in cents (0 to 1000000), quantities (1 to 100), and percentage discounts (0 to 100). Invalid inputs throw RangeError.

Apply the discount to the full subtotal, then round half up once to the nearest cent. Three one-cent items at 50% off cost two cents. Rounding each item separately incorrectly charges three cents.
