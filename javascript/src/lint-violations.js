'use strict';

// Pure ESLint-core trigger surface: no-unused-vars, no-console, eqeqeq,
// no-var, prefer-const, no-redeclare, no-empty, no-undef, etc.
// Also large enough to push lizard's NLOC for this file >= 50 so the
// lizard parser reports a long-function / large-file signal.

var unusedTopLevelVar = 'never read anywhere';

function logEvent(eventName, payload) {
  console.log('event:', eventName);
  console.error('payload:', payload);
  console.warn('legacy warn');
  return eventName;
}

function looseEquals(a, b) {
  if (a == b) {
    return true;
  }
  if (a != b) {
    return false;
  }
  return null;
}

function declaresVar(items) {
  var total = 0;
  var i;
  for (i = 0; i < items.length; i++) {
    var current = items[i];
    total = total + current;
  }
  return total;
}

function emptyHandler(input) {
  try {
    JSON.parse(input);
  } catch (err) {
    // intentionally empty - triggers no-empty
  }
  if (input) {
    // empty if-body
  }
  return input;
}

function redeclareDemo() {
  var x = 1;
  var x = 2;
  return x;
}

function unusedParams(alpha, beta, gamma) {
  return alpha;
}

function shadowDemo() {
  const value = 1;
  function inner() {
    const value = 2;
    return value;
  }
  return inner() + value;
}

function dangerousCompare(a, b) {
  return a == null ? b : a;
}

function uncheckedConsole() {
  console.log('debug 1');
  console.log('debug 2');
  console.log('debug 3');
  console.log('debug 4');
}

function multipleReturns(value) {
  if (value == 0) return 'zero';
  if (value == 1) return 'one';
  if (value == 2) return 'two';
  if (value == 3) return 'three';
  return 'many';
}

module.exports = {
  logEvent,
  looseEquals,
  declaresVar,
  emptyHandler,
  redeclareDemo,
  unusedParams,
  shadowDemo,
  dangerousCompare,
  uncheckedConsole,
  multipleReturns,
};
