'use strict';

const { test } = require('node:test');
const assert = require('node:assert');
const { priceLabel } = require('../lib/pricing');

test('priceLabel starts with a dollar sign', () => {
  assert.ok(priceLabel(250).startsWith('$'));
});

test('priceLabel formats cents as dollars', () => {
  assert.strictEqual(priceLabel(250), '$2.50');
});

test('priceLabel pads sub-dollar cents', () => {
  assert.strictEqual(priceLabel(205), '$2.05');
});
