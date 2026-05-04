'use strict';

// Mocha spec covering ~70% of src/discount-engine.js. The VIP coupon arm and
// the zone-B/C/default branches of shippingCost are intentionally NOT tested
// so nyc, js-path-coverage, defs-uses, and stryker all see real gaps.

const assert = require('node:assert/strict');
const {
  TIER_DISCOUNT,
  computeBasePrice,
  tierDiscount,
  loyaltyBonus,
  applyCoupon,
  shippingCost,
  computeTotal,
} = require('../src/discount-engine');

describe('computeBasePrice', () => {
  it('returns 0 for non-array / empty input', () => {
    assert.equal(computeBasePrice(null), 0);
    assert.equal(computeBasePrice(undefined), 0);
    assert.equal(computeBasePrice('nope'), 0);
    assert.equal(computeBasePrice([]), 0);
  });

  it('skips malformed or non-positive items', () => {
    const total = computeBasePrice([
      null,
      { price: '10', qty: 1 },
      { price: 10, qty: 0 },
      { price: -1, qty: 2 },
      { price: 5, qty: 3 },
    ]);
    assert.equal(total, 15);
  });

  it('sums price * qty for valid items', () => {
    assert.equal(computeBasePrice([{ price: 2, qty: 4 }, { price: 1.5, qty: 2 }]), 11);
  });
});

describe('tierDiscount', () => {
  it('maps known tiers', () => {
    assert.equal(tierDiscount('standard'), 0);
    assert.equal(tierDiscount('silver'), 0.05);
    assert.equal(tierDiscount('gold'), 0.10);
    assert.equal(tierDiscount('platinum'), 0.15);
  });

  it('falls back to 0 for unknown tier', () => {
    assert.equal(tierDiscount('diamond'), 0);
  });

  it('exposes an immutable tier table', () => {
    assert.ok(Object.isFrozen(TIER_DISCOUNT));
  });
});

describe('loyaltyBonus', () => {
  it('returns 0 for non-positive years', () => {
    assert.equal(loyaltyBonus(0), 0);
    assert.equal(loyaltyBonus(-1), 0);
  });

  it('tiers bonus by years active', () => {
    assert.equal(loyaltyBonus(1), 0.01);
    assert.equal(loyaltyBonus(5), 0.03);
    assert.equal(loyaltyBonus(10), 0.05);
  });
});

describe('applyCoupon', () => {
  it('returns subtotal unchanged when coupon missing', () => {
    assert.equal(applyCoupon(100, null), 100);
  });

  it('applies WELCOME past threshold', () => {
    assert.equal(applyCoupon(50, { code: 'WELCOME' }), 40);
  });

  it('applies BIG past threshold', () => {
    assert.equal(applyCoupon(200, { code: 'BIG' }), 160);
  });
  // VIP arm intentionally NOT tested -> coverage gap.
});

describe('shippingCost', () => {
  it('returns 0 for non-positive weight', () => {
    assert.equal(shippingCost(0, 'A'), 0);
    assert.equal(shippingCost(-1, 'A'), 0);
  });

  it('computes zone A rate', () => {
    assert.equal(shippingCost(2, 'A'), 3);
  });
  // zones B/C/default intentionally NOT tested -> coverage gap.
});

describe('computeTotal', () => {
  it('returns 0 for invalid order shapes', () => {
    assert.equal(computeTotal(null), 0);
    assert.equal(computeTotal({ items: [] }), 0);
  });

  it('caps combined discount at 20%', () => {
    const order = {
      items: [{ price: 100, qty: 1 }],
      tier: 'platinum',
      yearsActive: 50,
    };
    assert.equal(computeTotal(order), 80);
  });

  it('composes tier + loyalty + coupon end-to-end', () => {
    const order = {
      items: [{ price: 40, qty: 2 }],
      tier: 'silver',
      yearsActive: 6,
      coupon: { code: 'WELCOME' },
    };
    assert.equal(computeTotal(order), 63.6);
  });
});
