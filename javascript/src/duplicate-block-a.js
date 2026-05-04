'use strict';

// jscpd duplicate target A. The body below is byte-identical to
// duplicate-block-b.js so jscpd reports a single clone pair >= 30 lines.

function processOrderA(order) {
  if (!order || typeof order !== 'object') {
    return null;
  }
  const items = Array.isArray(order.items) ? order.items : [];
  let subtotal = 0;
  let unitCount = 0;
  for (const item of items) {
    if (!item || typeof item.price !== 'number') {
      continue;
    }
    if (typeof item.qty !== 'number' || item.qty <= 0) {
      continue;
    }
    if (item.price < 0) {
      continue;
    }
    subtotal += item.price * item.qty;
    unitCount += item.qty;
  }
  let discount = 0;
  if (subtotal > 1000) {
    discount = 0.15;
  } else if (subtotal > 500) {
    discount = 0.10;
  } else if (subtotal > 100) {
    discount = 0.05;
  }
  const taxRate = order.taxRate || 0.08;
  const afterDiscount = subtotal * (1 - discount);
  const tax = afterDiscount * taxRate;
  const total = afterDiscount + tax;
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount,
    afterDiscount: Math.round(afterDiscount * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total: Math.round(total * 100) / 100,
    unitCount,
  };
}

module.exports = { processOrderA };
