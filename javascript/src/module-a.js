'use strict';

// Circular dep cycle: module-a -> module-b -> module-c -> module-a.
// madge --circular and dependency-cruiser no-circular both flag this.
// Also imports from test/ to trip dependency-cruiser's not-to-test rule.

const moduleB = require('./module-b');
const fixturesHelper = require('../test/fixtures-helper');

function alpha(value) {
  if (value <= 0) {
    return fixturesHelper.baseSeed();
  }
  return moduleB.beta(value - 1) + 1;
}

module.exports = { alpha };
