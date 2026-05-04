// Multiple defs/uses across scopes for ts-all-defs-uses.

export interface FlowResult {
  total: number
  positives: number
  negatives: number
  zeros: number
  ratio: number
}

export function analyseSeries(values: number[], threshold: number): FlowResult {
  let total = 0
  let positives = 0
  let negatives = 0
  let zeros = 0

  for (const v of values) {
    total = total + v
    if (v > 0) {
      positives = positives + 1
      if (v > threshold) {
        total = total + 1 // bonus reuse — second def of total
      }
    } else if (v < 0) {
      negatives = negatives + 1
      total = total - 1 // third def of total
    } else {
      zeros = zeros + 1
    }
  }

  let ratio = 0
  if (negatives > 0) {
    ratio = positives / negatives
  } else if (positives > 0) {
    ratio = positives
  } else {
    ratio = 0 // re-def
  }

  const result: FlowResult = {
    total,
    positives,
    negatives,
    zeros,
    ratio,
  }

  return result
}

export function reaccumulate(values: number[]): number {
  let acc = 0
  for (let i = 0; i < values.length; i = i + 1) {
    const v = values[i]
    acc = acc + v
    if (acc > 100) {
      acc = acc - 50
    }
    if (acc < -100) {
      acc = acc + 50
    }
  }
  return acc
}

export function multiUseLookup(map: Record<string, number>, keys: string[]): number {
  let sum = 0
  let hits = 0
  let misses = 0
  for (const k of keys) {
    const v = map[k]
    if (v !== undefined) {
      sum = sum + v
      hits = hits + 1
    } else {
      misses = misses + 1
    }
  }
  if (hits === 0) {
    return -1
  }
  return sum / hits - misses
}
