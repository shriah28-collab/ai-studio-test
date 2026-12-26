const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('./calculate.cjs');
for (const [a,b,c,expected] of [[1,3,50,2],[1,5,50,3],[1,1,51,0],[100000,100,0,10000000],[100000,100,100,0]]) {
  test('regression ' + [a,b,c].join(','), () => assert.equal(calculate(a,b,c), expected));
}
