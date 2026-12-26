const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('./calculate.cjs');
for (const [a,b,c,expected] of [[1,3,50,2],[1,1,50,1],[250,4,0,1000],[1000,2,10,1800],[999,3,15,2547],[2000,5,33,6700],[100000,100,100,0]]) {
  test('unit ' + [a,b,c].join(','), () => assert.equal(calculate(a,b,c), expected));
}
