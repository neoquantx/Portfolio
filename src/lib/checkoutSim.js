// Bounded checkout-agent decision logic, extracted from the simulator UI so
// guardrails can be unit-tested. Pure functions: no I/O, no side effects.

export const CART_CAP = 2000;
export const CONFIRM_FLOOR = 500;

/** Negotiate an offer against a product floor/list price. */
export function negotiateDecision({ offer, floor, price, revoked = false }) {
  const val = Number.parseInt(offer, 10);
  if (!val || Number.isNaN(val) || val <= 0) return { kind: 'invalid', reason: 'enter an offer amount first' };
  if (revoked) return { kind: 'denied', reason: 'access revoked' };
  if (val >= floor && val <= price) return { kind: 'accepted', reason: `accepted at Rs.${val} (floor Rs.${floor})`, value: val };
  if (val < floor) return { kind: 'counter', reason: `below floor Rs.${floor}, try Rs.${floor}`, counter: floor };
  return { kind: 'note', reason: `above list Rs.${price}, no discount needed` };
}

/** Decide whether a payment may proceed. Audit-first, bounded, revocable. */
export function paymentDecision({ total, revoked = false, failRequested = false, confirmed = false }) {
  if (revoked) return { kind: 'blocked', reason: 'access revoked by user' };
  if (failRequested) return { kind: 'failed', reason: 'simulated gateway error — calm retry suggested, no stack trace' };
  if (!Number.isFinite(total) || total <= 0) return { kind: 'invalid', reason: 'cart is empty' };
  if (total > CART_CAP) return { kind: 'blocked', reason: `Rs.${total} exceeds Rs.${CART_CAP} cap` };
  if (total >= CONFIRM_FLOOR && !confirmed) return { kind: 'confirm', reason: `Rs.${total} needs one-tap confirm (${CONFIRM_FLOOR}-${CART_CAP} band)` };
  return { kind: 'approved', reason: `Rs.${total} captured, audit sealed` };
}
