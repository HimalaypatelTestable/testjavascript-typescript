// biome-ignore lint: bait file with deliberate diagnostics.
// This file exists to trigger biome lint errors. Do not import in production code.

// 1. noExplicitAny — explicit any
export function takeAny(input: any): any {
  return input
}

// 2. noImplicitAnyLet — let without type
// biome-disable-next-line is intentionally NOT used so biome flags this.
export function implicitLet(): number {
  let value
  value = 42
  return value as number
}

// 3. noUnusedVariables / noUnusedImports
const unusedConst = "never used"
let unusedLet = 10

// 4. noDoubleEquals — sloppy equality
export function looseEqual(a: number, b: number): boolean {
  if (a == b) {
    return true
  }
  return false
}

// 5. noAssignInExpressions — assignment inside expression
export function assignInExpr(x: number): number {
  let y = 0
  if ((y = x + 1) > 0) {
    return y
  }
  return -1
}

// 6. useConst — using let where const works
export function preferConst(): number {
  let result = 100
  return result
}

// 7. useTemplate — string concatenation that should be a template literal
export function concatString(name: string, age: number): string {
  return "Hello " + name + ", age " + age
}

// 8. noUselessTernary
export function silly(flag: boolean): boolean {
  return flag ? true : false
}

// 9. another any
export const anyArray: any[] = [1, "two", { three: 3 }]

// 10. unused import would go here but we keep imports valid; unused locals suffice.
export function silenceUnused(): number {
  return unusedLet + unusedConst.length
}
