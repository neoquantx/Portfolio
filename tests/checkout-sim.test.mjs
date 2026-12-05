import test from 'node:test';
import assert from 'node:assert/strict';
import { negotiateDecision, paymentDecision, CART_CAP, CONFIRM_FLOOR } from '../src/lib/checkoutSim.js';

test('valid checkout approval under confirm floor', () => {
  assert.equal(paymentDecision({ total: 349 }).kind, 'approved');
});

test('confirm band requires explicit confirmation, then approves', () => {
  assert.equal(paymentDecision({ total: 899 }).kind, 'confirm');
  assert.equal(paymentDecision({ total: 899, confirmed: true }).kind, 'approved');
});

test('budget-limit rejection above cap', () => {
  assert.equal(paymentDecision({ total: CART_CAP + 1 }).kind, 'blocked');
  assert.equal(paymentDecision({ total: CART_CAP, confirmed: true }).kind, 'approved');
});

test('invalid and missing inputs rejected', () => {
  assert.equal(paymentDecision({ total: 0 }).kind, 'invalid');
  assert.equal(paymentDecision({ total: NaN }).kind, 'invalid');
  assert.equal(negotiateDecision({ offer: '', floor: 100, price: 200 }).kind, 'invalid');
  assert.equal(negotiateDecision({ offer: 'abc', floor: 100, price: 200 }).kind, 'invalid');
});

test('guardrail: revocation blocks negotiation and payment', () => {
  assert.equal(negotiateDecision({ offer: '150', floor: 100, price: 200, revoked: true }).kind, 'denied');
  assert.equal(paymentDecision({ total: 100, revoked: true }).kind, 'blocked');
});

test('negotiation boundaries: floor accepted, below floor countered', () => {
  assert.equal(negotiateDecision({ offer: '809', floor: 809, price: 899 }).kind, 'accepted');
  assert.equal(negotiateDecision({ offer: '800', floor: 809, price: 899 }).kind, 'counter');
  assert.equal(negotiateDecision({ offer: '950', floor: 809, price: 899 }).kind, 'note');
});

test('simulated gateway failure is an error state, not success', () => {
  assert.equal(paymentDecision({ total: 100, failRequested: true }).kind, 'failed');
});

test('repeated execution is deterministic (no hidden state)', () => {
  const a = paymentDecision({ total: 899 });
  const b = paymentDecision({ total: 899 });
  assert.deepEqual(a, b);
});
