import { describe, it, expect } from "vitest"
import { formatCurrency, clamp, deepEqual, categorize, chunk, unique } from "../src/utils"

describe("utils", () => {
  it("formats USD", () => {
    expect(formatCurrency(12.5, "USD")).toBe("$12.50")
  })

  it("clamps within range", () => {
    expect(clamp(5, 0, 10)).toBe(5)
    expect(clamp(-1, 0, 10)).toBe(0)
    expect(clamp(11, 0, 10)).toBe(10)
  })

  it("deep equal primitives and shallow objects", () => {
    expect(deepEqual({ a: 1 }, { a: 1 })).toBe(true)
    expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false)
  })

  it("categorizes scores", () => {
    expect(categorize(95, true, false)).toBe("excellent")
    expect(categorize(0, false, true)).toBe("exempt")
  })

  it("chunks arrays", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
  })

  it("returns unique values", () => {
    expect(unique([1, 1, 2, 3, 3])).toEqual([1, 2, 3])
  })
})
