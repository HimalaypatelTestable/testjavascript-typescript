'use strict';

// Middle of the cycle: module-b -> module-c -> module-a.

const moduleC = require('./module-c');

function beta(value) {
  if (value <= 0) {
    return 0;
  }
  return moduleC.gamma(value - 1) * 2;
}

module.exports = { beta };
