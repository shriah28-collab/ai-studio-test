const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('./calculate.cjs');
for (const [a,b,c,expected] of [[101,20,5,85],[199,50,0,99],[1000,10,0,900],[2500,25,150,2025],[999,33,7,676],[0,50,0,0],[5000,100,300,300]]) {
  test('unit ' + [a,b,c].join(','), () => assert.equal(calculate(a,b,c), expected));
}
