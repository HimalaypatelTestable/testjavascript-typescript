'use strict';

// Closes the cycle: module-c -> module-a.

const moduleA = require('./module-a');

function gamma(value) {
  if (value <= 0) {
    return 1;
  }
  return moduleA.alpha(value - 1) + 3;
}

module.exports = { gamma };
