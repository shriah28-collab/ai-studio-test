const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('./calculate.cjs');
for (const [a,b,c,expected] of [[101,20,5,85],[199,50,0,99],[0,0,0,0],[100,100,250,250],[100,0,50,150]]) {
  test('regression ' + [a,b,c].join(','), () => assert.equal(calculate(a,b,c), expected));
}
