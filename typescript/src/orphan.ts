// Orphan module — not imported anywhere, mimics madge orphan equivalent.

export function orphanedHelper(value: number): number {
  return value * 2 + 1
}

export function unusedFormatter(label: string, value: number): string {
  return `${label}: ${value}`
}
