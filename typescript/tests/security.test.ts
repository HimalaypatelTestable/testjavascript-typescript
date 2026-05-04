import { describe, it, expect } from "vitest"
import { validateEmail } from "../src/security"

describe("security smoke", () => {
  it("matches a valid-looking email", () => {
    expect(validateEmail("user@example.com")).toBe(true)
  })
})
