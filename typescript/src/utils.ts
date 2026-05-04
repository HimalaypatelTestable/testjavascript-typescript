// Utility helpers used by tests; keep mostly clean.

export function formatCurrency(amount: number, currency: string): string {
  if (currency === "USD") {
    return `$${amount.toFixed(2)}`
  }
  if (currency === "EUR") {
    return `€${amount.toFixed(2)}`
  }
  return `${currency} ${amount.toFixed(2)}`
}

export function clamp(value: number, min: number, max: number): number {
  if (value < min) {
    return min
  }
  if (value > max) {
    return max
  }
  return value
}

export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) {
    return true
  }
  if (typeof a !== typeof b) {
    return false
  }
  if (typeof a !== "object" || a === null) {
    return false
  }
  const aKeys = Object.keys(a as object)
  const bKeys = Object.keys(b as object)
  if (aKeys.length !== bKeys.length) {
    return false
  }
  return aKeys.every(
    (k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]),
  )
}

export function categorize(score: number, passing: boolean, exempt: boolean): string {
  if (exempt) {
    return "exempt"
  }
  if (passing) {
    if (score >= 90) {
      return "excellent"
    }
    if (score >= 75) {
      return "good"
    }
    return "passing"
  }
  if (score >= 50) {
    return "borderline"
  }
  return "failing"
}

export function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = []
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }
  return result
}

export function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr))
}
