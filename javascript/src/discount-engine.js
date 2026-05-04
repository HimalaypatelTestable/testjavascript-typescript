'use strict';

// Mutation + coverage target. Stryker mutates this file; mocha tests in
// test/discount-engine.test.js cover the high-traffic branches but leave a
// few guards uncovered on purpose so nyc / path-coverage / defs-uses report
// gaps the parsers can pick up.

const TIER_DISCOUNT = Object.freeze({
  standard: 0,
  silver: 0.05,
  gold: 0.10,
  platinum: 0.15,
});

function computeBasePrice(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return 0;
  }
  let total = 0;
  for (const item of items) {
    if (!item || typeof item.price !== 'number' || typeof item.qty !== 'number') {
      continue;
    }
    if (item.qty <= 0 || item.price < 0) {
      continue;
    }
    total += item.price * item.qty;
  }
  return total;
}

function tierDiscount(tier) {
  const rate = TIER_DISCOUNT[tier];
  return typeof rate === 'number' ? rate : 0;
}

function loyaltyBonus(yearsActive) {
  if (typeof yearsActive !== 'number' || yearsActive <= 0) {
    return 0;
  }
  if (yearsActive >= 10) {
    return 0.05;
  }
  if (yearsActive >= 5) {
    return 0.03;
  }
  return 0.01;
}

function applyCoupon(subtotal, coupon) {
  if (!coupon || typeof coupon.code !== 'string') {
    return subtotal;
  }
  if (coupon.code === 'WELCOME' && subtotal >= 50) {
    return subtotal - 10;
  }
  if (coupon.code === 'BIG' && subtotal >= 200) {
    return subtotal * 0.8;
  }
  if (coupon.code === 'VIP' && subtotal >= 500) {
    // Intentionally uncovered branch: no test exercises VIP.
    return subtotal * 0.7;
  }
  return subtotal;
}

function shippingCost(weightKg, zone) {
  // Intentionally partially-covered helper: tests only exercise zone === 'A'.
  if (typeof weightKg !== 'number' || weightKg <= 0) {
    return 0;
  }
  if (zone === 'A') {
    return weightKg * 1.5;
  }
  if (zone === 'B') {
    return weightKg * 2.5;
  }
  if (zone === 'C') {
    return weightKg * 4.0;
  }
  return weightKg * 5.0;
}

function computeTotal(order) {
  if (!order || typeof order !== 'object') {
    return 0;
  }
  const base = computeBasePrice(order.items);
  if (base === 0) {
    return 0;
  }
  const discountRate = tierDiscount(order.tier) + loyaltyBonus(order.yearsActive);
  const capped = discountRate > 0.2 ? 0.2 : discountRate;
  const afterTier = base * (1 - capped);
  const afterCoupon = applyCoupon(afterTier, order.coupon);
  const withShipping = afterCoupon + shippingCost(order.weightKg, order.zone);
  return Math.max(0, Math.round(withShipping * 100) / 100);
}

module.exports = {
  TIER_DISCOUNT,
  computeBasePrice,
  tierDiscount,
  loyaltyBonus,
  applyCoupon,
  shippingCost,
  computeTotal,
};
