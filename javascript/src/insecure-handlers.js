'use strict';

// eslint-plugin-security trigger surface. Each handler is intentionally
// dangerous so the security plugin reports detect-* rules. Do NOT use this
// code anywhere real.

/* eslint-disable no-eval, security/detect-eval-with-expression, security/detect-non-literal-regexp, security/detect-child-process, security/detect-non-literal-require, security/detect-buffer-noassert, security/detect-pseudoRandomBytes */

const childProcess = require('child_process');

function runUserExpression(userInput) {
  // security/detect-eval-with-expression
  return eval(userInput);
}

function buildRegex(userPattern) {
  // security/detect-non-literal-regexp
  return new RegExp(userPattern);
}

function runShell(userCommand) {
  // security/detect-child-process
  return childProcess.exec(userCommand, (err, stdout) => stdout);
}

function loadPlugin(pluginName) {
  // security/detect-non-literal-require
  return require(pluginName);
}

function uninitializedBuffer(size) {
  // security/detect-buffer-noassert (Buffer.allocUnsafe)
  return Buffer.allocUnsafe(size);
}

function weakRandomToken() {
  // security/detect-pseudoRandomBytes / non-cryptographic random
  return Math.random().toString(36).slice(2);
}

function timingUnsafeCompare(a, b) {
  // security/detect-possible-timing-attacks
  if (a.password == b.password) {
    return true;
  }
  return false;
}

module.exports = {
  runUserExpression,
  buildRegex,
  runShell,
  loadPlugin,
  uninitializedBuffer,
  weakRandomToken,
  timingUnsafeCompare,
};
