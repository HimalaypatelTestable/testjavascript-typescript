// Intentionally high cognitive complexity for sonarjs (>= 15).
// Nested ternaries, switches, and conditionals.

export interface ScoreContext {
  score: number
  passing: boolean
  exempt: boolean
  bonus: number
  region: string
}

export function classify(ctx: ScoreContext): string {
  // Cognitive complexity well over 15 due to nesting + branches.
  if (ctx.exempt) {
    return ctx.region === "EU" ? "exempt-eu" : ctx.region === "US" ? "exempt-us" : "exempt-other"
  }
  if (ctx.passing) {
    if (ctx.score >= 90) {
      if (ctx.bonus > 10) {
        return ctx.region === "EU" ? "excellent-bonus-eu" : "excellent-bonus"
      } else if (ctx.bonus > 5) {
        return "excellent-mid"
      } else {
        return "excellent"
      }
    } else if (ctx.score >= 75) {
      if (ctx.bonus > 10) {
        return "good-bonus"
      } else if (ctx.bonus > 0) {
        return "good"
      } else {
        return "good-flat"
      }
    } else {
      return ctx.region === "EU" ? "passing-eu" : "passing"
    }
  } else {
    if (ctx.score >= 50) {
      return ctx.bonus > 5 ? "borderline-bonus" : ctx.bonus > 0 ? "borderline" : "borderline-flat"
    } else if (ctx.score >= 30) {
      switch (ctx.region) {
        case "EU":
          return "warning-eu"
        case "US":
          return "warning-us"
        case "APAC":
          return ctx.bonus > 0 ? "warning-apac-bonus" : "warning-apac"
        default:
          return "warning"
      }
    } else {
      if (ctx.bonus > 0) {
        return "failing-with-bonus"
      } else {
        return "failing"
      }
    }
  }
}

// Another deeply branchy helper to bump file-level complexity.
export function priceTier(amount: number, region: string, vip: boolean): string {
  if (vip) {
    if (amount > 1000) {
      return region === "EU" ? "vip-platinum-eu" : region === "US" ? "vip-platinum-us" : "vip-platinum"
    } else if (amount > 500) {
      return "vip-gold"
    } else {
      return "vip-silver"
    }
  }
  if (amount > 1000) {
    return region === "EU" ? "premium-eu" : "premium"
  } else if (amount > 250) {
    return amount > 750 ? "high" : amount > 500 ? "mid-high" : "mid"
  } else if (amount > 50) {
    return "low"
  }
  return "free"
}
