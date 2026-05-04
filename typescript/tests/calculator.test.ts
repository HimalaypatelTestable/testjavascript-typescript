import { describe, it, expect, beforeEach } from "vitest"
import { Calculator } from "../src/calculator"

describe("Calculator", () => {
  let calc: Calculator

  beforeEach(() => {
    calc = new Calculator()
  })

  describe("add", () => {
    it("adds two positive numbers", () => {
      expect(calc.add(2, 3)).toBe(5)
    })

    it("adds negative numbers", () => {
      expect(calc.add(-1, -2)).toBe(-3)
    })

    it("adds zero", () => {
      expect(calc.add(5, 0)).toBe(5)
    })
  })

  describe("subtract", () => {
    it("subtracts two numbers", () => {
      expect(calc.subtract(10, 4)).toBe(6)
    })

    it("subtracts to negative result", () => {
      expect(calc.subtract(3, 10)).toBe(-7)
    })
  })

  describe("multiply", () => {
    it("multiplies two positive numbers", () => {
      expect(calc.multiply(3, 4)).toBe(12)
    })

    it("multiplies by zero", () => {
      expect(calc.multiply(5, 0)).toBe(0)
    })
  })

  describe("divide", () => {
    it("divides two numbers", () => {
      expect(calc.divide(10, 2)).toBe(5)
    })

    it("throws on divide by zero", () => {
      expect(() => calc.divide(5, 0)).toThrow("Division by zero")
    })
  })

  describe("evaluate", () => {
    it("evaluates add", () => {
      expect(calc.evaluate("add", 1, 2)).toBe(3)
    })

    it("evaluates subtract", () => {
      expect(calc.evaluate("subtract", 5, 2)).toBe(3)
    })

    it("evaluates multiply", () => {
      expect(calc.evaluate("multiply", 3, 3)).toBe(9)
    })

    it("evaluates divide", () => {
      expect(calc.evaluate("divide", 9, 3)).toBe(3)
    })

    it("evaluates pow", () => {
      expect(calc.evaluate("pow", 2, 3)).toBe(8)
    })

    it("evaluates abs", () => {
      expect(calc.evaluate("abs", -5, 0)).toBe(5)
    })

    it("evaluates sqrt", () => {
      expect(calc.evaluate("sqrt", 9, 0)).toBe(3)
    })

    it("throws on unknown op", () => {
      expect(() => calc.evaluate("unknown", 1, 2)).toThrow("Unknown op")
    })
    // Intentionally not covering: mod, floor, ceil, max, min, sqrt-negative branch.
  })

  describe("history", () => {
    it("records results in history", () => {
      calc.add(1, 2)
      calc.multiply(3, 4)
      expect(calc.getHistory()).toEqual([3, 12])
    })

    it("clears history", () => {
      calc.add(1, 1)
      calc.clearHistory()
      expect(calc.getHistory()).toEqual([])
    })
  })

  describe("bucket", () => {
    it("classifies negative", () => {
      expect(calc.bucket(-5)).toBe("negative")
    })

    it("classifies zero", () => {
      expect(calc.bucket(0)).toBe("zero")
    })

    it("classifies tiny", () => {
      expect(calc.bucket(5)).toBe("tiny")
    })

    it("classifies small", () => {
      expect(calc.bucket(50)).toBe("small")
    })
    // Intentionally not covering: medium, large, huge.
  })

  describe("sumArray / productArray", () => {
    it("sums array values", () => {
      expect(calc.sumArray([1, 2, 3, 4])).toBe(10)
    })

    it("multiplies array values", () => {
      expect(calc.productArray([2, 3, 4])).toBe(24)
    })
  })

  // safeDivide intentionally not tested — leaves branches uncovered for delta metric.
})
