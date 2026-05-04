// Calculator module: branchy logic for path-coverage, mutation testing, and lizard CC.

export class Calculator {
  private history: number[] = []

  add(a: number, b: number): number {
    const result = a + b
    this.history.push(result)
    return result
  }

  subtract(a: number, b: number): number {
    const result = a - b
    this.history.push(result)
    return result
  }

  multiply(a: number, b: number): number {
    const result = a * b
    this.history.push(result)
    return result
  }

  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Division by zero")
    }
    const result = a / b
    this.history.push(result)
    return result
  }

  // High cyclomatic complexity (lizard / sonarjs trigger): CC ~12
  evaluate(op: string, a: number, b: number): number {
    if (op === "add") {
      return this.add(a, b)
    } else if (op === "subtract") {
      return this.subtract(a, b)
    } else if (op === "multiply") {
      return this.multiply(a, b)
    } else if (op === "divide") {
      return this.divide(a, b)
    } else if (op === "mod") {
      if (b === 0) {
        throw new Error("Mod by zero")
      }
      return a % b
    } else if (op === "pow") {
      return Math.pow(a, b)
    } else if (op === "abs") {
      return Math.abs(a)
    } else if (op === "sqrt") {
      if (a < 0) {
        throw new Error("Cannot sqrt negative")
      }
      return Math.sqrt(a)
    } else if (op === "floor") {
      return Math.floor(a)
    } else if (op === "ceil") {
      return Math.ceil(a)
    } else if (op === "max") {
      return Math.max(a, b)
    } else if (op === "min") {
      return Math.min(a, b)
    } else {
      throw new Error(`Unknown op: ${op}`)
    }
  }

  // Branchy: range-bucket function with multiple paths so coverage misses some
  bucket(value: number): string {
    if (value < 0) {
      return "negative"
    }
    if (value === 0) {
      return "zero"
    }
    if (value < 10) {
      return "tiny"
    }
    if (value < 100) {
      return "small"
    }
    if (value < 1000) {
      return "medium"
    }
    if (value < 10000) {
      return "large"
    }
    return "huge"
  }

  getHistory(): number[] {
    return this.history
  }

  clearHistory(): void {
    this.history = []
  }

  sumArray(nums: number[]): number {
    let total = 0
    for (const n of nums) {
      total = total + n
    }
    return total
  }

  productArray(nums: number[]): number {
    let total = 1
    for (const n of nums) {
      total = total * n
    }
    return total
  }

  // Conditional path used to leave some branches uncovered
  safeDivide(a: number, b: number, fallback: number): number {
    if (b === 0) {
      return fallback
    }
    if (a === 0) {
      return 0
    }
    return a / b
  }
}
