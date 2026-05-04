'use strict';

// Helper file referenced from src/module-a.js solely to trigger
// dependency-cruiser's not-to-test forbidden rule.

function baseSeed() {
  return 42;
}

module.exports = { baseSeed };
