// Duplicate block B — paired with duplicate-a.ts to trigger jscpd-ts.

export interface OrderRecord {
  id: string
  amount: number
  currency: string
  status: string
}

export function processOrdersB(orders: OrderRecord[]): {
  total: number
  approved: number
  rejected: number
  pending: number
} {
  let total = 0
  let approved = 0
  let rejected = 0
  let pending = 0
  for (const order of orders) {
    if (order.currency === "USD") {
      total += order.amount
    } else if (order.currency === "EUR") {
      total += order.amount * 1.1
    } else if (order.currency === "GBP") {
      total += order.amount * 1.25
    } else {
      total += order.amount
    }
    if (order.status === "approved") {
      approved += 1
    } else if (order.status === "rejected") {
      rejected += 1
    } else if (order.status === "pending") {
      pending += 1
    }
  }
  const summary = {
    total: Math.round(total * 100) / 100,
    approved,
    rejected,
    pending,
  }
  return summary
}

export function describeOrderB(order: OrderRecord): string {
  const prefix = `Order ${order.id}`
  const amountStr = order.amount.toFixed(2)
  const currency = order.currency
  const status = order.status
  return `${prefix} for ${amountStr} ${currency} (${status})`
}
