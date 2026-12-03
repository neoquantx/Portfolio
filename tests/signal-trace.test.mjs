import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatSignalCount,
  isBotUserAgent,
  nextDisplayValue,
  shouldCountSession,
  fetchSignalCount,
} from '../src/lib/signalTrace.js';

const HUMAN = { hostname: 'himanshu.dev', userAgent: 'Mozilla/5.0 (Macintosh) Chrome/126 Safari/537.36', webdriver: false, alreadyCounted: false, isDevBuild: false };

test('refresh / same session does not count twice', () => {
  assert.equal(shouldCountSession(HUMAN), true);
  assert.equal(shouldCountSession({ ...HUMAN, alreadyCounted: true }), false);
});

test('dev hosts and dev builds never count', () => {
  assert.equal(shouldCountSession({ ...HUMAN, hostname: 'localhost' }), false);
  assert.equal(shouldCountSession({ ...HUMAN, hostname: '127.0.0.1' }), false);
  assert.equal(shouldCountSession({ ...HUMAN, isDevBuild: true }), false);
});

test('bots and automation are excluded', () => {
  assert.equal(isBotUserAgent('Mozilla/5.0 (compatible; Googlebot/2.1)'), true);
  assert.equal(isBotUserAgent('HeadlessChrome/126'), true);
  assert.equal(shouldCountSession({ ...HUMAN, webdriver: true }), false);
  assert.equal(shouldCountSession({ ...HUMAN, userAgent: 'curl/8 bot' }), false);
});

test('counter formats with leading zeros, unknown stays neutral', () => {
  assert.equal(formatSignalCount(0), '000000');
  assert.equal(formatSignalCount(42), '000042');
  assert.equal(formatSignalCount(1234567), '1234567');
  assert.equal(formatSignalCount(null), '------');
  assert.equal(formatSignalCount(NaN), '------');
});

test('display value eases toward the real value and snaps when asked', () => {
  let v = nextDisplayValue(0, 60);
  assert.ok(v > 0 && v < 60);
  assert.equal(nextDisplayValue(10, 60, true), 60);
  assert.equal(nextDisplayValue(null, 7), 7);
  assert.equal(nextDisplayValue(5, null), 5);
});

test('backend failure returns null (never a fabricated count)', async () => {
  const failing = async () => { throw new Error('offline'); };
  assert.equal(await fetchSignalCount({ fetchImpl: failing }), null);
  const badStatus = async () => ({ ok: false, status: 502, json: async () => ({}) });
  assert.equal(await fetchSignalCount({ fetchImpl: badStatus }), null);
});

test('own API 404 falls back to the public store; counted visit uses /up', async () => {
  const calls = [];
  const impl = async (url, opts) => {
    calls.push([url, opts?.method || 'GET']);
    if (String(url).startsWith('/api/')) return { ok: false, status: 404, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => ({ count: 128 }) };
  };
  assert.equal(await fetchSignalCount({ fetchImpl: impl, count: false }), 128);
  assert.ok(calls.some(([u]) => String(u).includes('/get/')));
  calls.length = 0;
  assert.equal(await fetchSignalCount({ fetchImpl: impl, count: true }), 128);
  assert.ok(calls.some(([u, m]) => String(u).startsWith('/api/') && m === 'POST'));
  assert.ok(calls.some(([u]) => String(u).includes('/hit/')));
});

test('concurrent counted visits each request one atomic increment', async () => {
  let server = 100;
  const impl = async (url) => {
    if (String(url).startsWith('/api/')) return { ok: false, status: 404, json: async () => ({}) };
    if (String(url).includes('/hit/')) { const mine = ++server; return { ok: true, status: 200, json: async () => ({ count: mine }) }; }
    return { ok: true, status: 200, json: async () => ({ count: server }) };
  };
  const results = await Promise.all([
    fetchSignalCount({ fetchImpl: impl, count: true }),
    fetchSignalCount({ fetchImpl: impl, count: true }),
    fetchSignalCount({ fetchImpl: impl, count: true }),
  ]);
  assert.equal(server, 103);
  assert.deepEqual([...results].sort((a, b) => a - b), [101, 102, 103]);
});
