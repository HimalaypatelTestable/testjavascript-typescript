'use strict';

// High cognitive + cyclomatic complexity target.
//   - lizard: classifyTransaction has CC >= 10 (many decision points)
//   - sonarjs/cognitive-complexity: nested ifs/switches push score >= 15

function classifyTransaction(tx) {
  if (!tx || typeof tx !== 'object') {
    return 'invalid';
  }
  if (typeof tx.amount !== 'number' || tx.amount < 0) {
    return 'invalid';
  }
  if (tx.currency === 'USD') {
    if (tx.amount > 10000) {
      if (tx.country === 'US') {
        if (tx.kyc === 'verified') {
          return 'high-value-domestic-verified';
        } else if (tx.kyc === 'pending') {
          return 'high-value-domestic-pending';
        } else {
          return 'high-value-domestic-blocked';
        }
      } else if (tx.country === 'CA' || tx.country === 'MX') {
        return tx.kyc === 'verified' ? 'high-value-nafta' : 'high-value-nafta-review';
      } else {
        return 'high-value-international';
      }
    } else if (tx.amount > 1000) {
      switch (tx.channel) {
        case 'web':
          return tx.device === 'mobile' ? 'mid-web-mobile' : 'mid-web-desktop';
        case 'pos':
          return tx.device === 'chip' ? 'mid-pos-chip' : 'mid-pos-swipe';
        case 'wire':
          return 'mid-wire';
        default:
          return 'mid-unknown';
      }
    } else if (tx.amount > 100) {
      return tx.recurring ? 'low-recurring' : 'low-oneoff';
    } else {
      return 'micro';
    }
  } else if (tx.currency === 'EUR' || tx.currency === 'GBP') {
    if (tx.amount > 5000) {
      return tx.kyc === 'verified' ? 'eu-high-verified' : 'eu-high-review';
    } else if (tx.amount > 500) {
      return 'eu-mid';
    } else {
      return 'eu-low';
    }
  } else if (tx.currency === 'JPY' || tx.currency === 'CNY') {
    if (tx.amount > 100000) {
      return 'asia-high';
    }
    return 'asia-standard';
  } else {
    return 'unsupported-currency';
  }
}

function nestedTernaryGrade(score, attempts, bonus) {
  // Deeply nested ternaries are a classic sonarjs cognitive-complexity hit.
  return typeof score !== 'number'
    ? 'unknown'
    : score < 0
      ? 'invalid'
      : score >= 90
        ? attempts <= 1
          ? bonus
            ? 'A++'
            : 'A+'
          : attempts <= 3
            ? 'A'
            : 'A-'
        : score >= 80
          ? attempts <= 2
            ? 'B+'
            : 'B'
          : score >= 70
            ? 'C'
            : score >= 60
              ? 'D'
              : 'F';
}

module.exports = { classifyTransaction, nestedTernaryGrade };
