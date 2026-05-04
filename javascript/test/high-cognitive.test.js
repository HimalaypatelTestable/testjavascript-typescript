'use strict';

// One smoke test for high-cognitive.js. Most branches of classifyTransaction
// and nestedTernaryGrade are deliberately NOT exercised so coverage / path
// coverage / defs-uses report the gaps.

const assert = require('node:assert/strict');
const { classifyTransaction, nestedTernaryGrade } = require('../src/high-cognitive');

describe('classifyTransaction', () => {
  it('rejects invalid input', () => {
    assert.equal(classifyTransaction(null), 'invalid');
  });

  it('classifies a simple USD micro transaction', () => {
    assert.equal(classifyTransaction({ currency: 'USD', amount: 10 }), 'micro');
  });
});

describe('nestedTernaryGrade', () => {
  it('handles non-numeric scores', () => {
    assert.equal(nestedTernaryGrade('x', 1, false), 'unknown');
  });

  it('returns F for low scores', () => {
    assert.equal(nestedTernaryGrade(40, 1, false), 'F');
  });
});
