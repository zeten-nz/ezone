import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate } from './formatDate.js';

test('uzbek dates use real month names, never "M09"', () => {
  const d = new Date(2026, 8, 3, 14, 5);
  assert.equal(formatDate(d, 'uz'), '3-sen, 2026');
  assert.equal(formatDate(d, 'uz', { year: false }), '3-sen');
  assert.equal(formatDate(d, 'uz', { time: true }), '3-sen, 2026 14:05');
  assert.doesNotMatch(formatDate(d, 'uz'), /M\d/);
});

test('empty or invalid input returns null', () => {
  assert.equal(formatDate(null, 'uz'), null);
  assert.equal(formatDate('not a date', 'uz'), null);
});

test('russian keeps Intl formatting', () => {
  assert.match(formatDate(new Date(2026, 8, 3), 'ru'), /2026/);
});
