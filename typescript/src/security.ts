// Intentional security issues for eslint-plugin-security.
// Excluded from coverage in vitest.config.ts.

import { execSync } from "child_process"
import * as fs from "fs"

// security/detect-eval-with-expression
export function runDynamic(expr: string): unknown {
  // eslint-disable-next-line no-eval
  return eval(expr)
}

// security/detect-non-literal-regexp
export function dynamicMatch(userInput: string, value: string): boolean {
  const re = new RegExp(userInput)
  return re.test(value)
}

// security/detect-unsafe-regex (catastrophic backtracking risk)
export function validateEmail(email: string): boolean {
  const re = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/
  return re.test(email)
}

// security/detect-child-process
export function runCommand(userInput: string): string {
  return execSync(`ls ${userInput}`).toString()
}

// security/detect-non-literal-fs-filename
export function readUserFile(filePath: string): string {
  return fs.readFileSync(filePath, "utf-8")
}

// security/detect-object-injection
export function getConfigValue(config: Record<string, unknown>, key: string): unknown {
  return config[key]
}

// security/detect-possible-timing-attacks
export function verifyToken(provided: string, expected: string): boolean {
  return provided === expected
}

// Another unsafe regex with nested quantifiers
export function unsafeMatch(input: string): boolean {
  const re = /^(a+)+$/
  return re.test(input)
}
