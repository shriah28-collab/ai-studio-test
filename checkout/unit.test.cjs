const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('./calculate.cjs');
for (const [a,b,c,expected] of [[101,20,5,85],[199,50,0,99],[1000,10,250,1150],[2500,15,0,2125],[0,0,0,0],[100,100,0,0],[100,0,5,105],[1,50,0,0],[333,33,7,230]]) {
  test('unit ' + [a,b,c].join(','), () => assert.equal(calculate(a,b,c), expected));
}
