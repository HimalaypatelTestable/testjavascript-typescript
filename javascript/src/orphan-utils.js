'use strict';

// Orphan module: nothing in src/ or test/ imports this file.
// madge --orphans and dependency-cruiser no-orphans both flag it.

function camelCase(input) {
  if (typeof input !== 'string') {
    return '';
  }
  return input
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''))
    .replace(/^(.)/, (m) => m.toLowerCase());
}

function snakeCase(input) {
  if (typeof input !== 'string') {
    return '';
  }
  return input
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[\s-]+/g, '_')
    .toLowerCase();
}

function clamp(value, min, max) {
  if (typeof value !== 'number') {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

module.exports = { camelCase, snakeCase, clamp };
