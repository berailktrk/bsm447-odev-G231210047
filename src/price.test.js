import test from 'node:test';
import assert from 'node:assert/strict';
import { priceText } from './price.js';

test('fiyat kredi olarak yazılır, sıfır ücretsizdir', () => {
  assert.equal(priceText(2900), '2900 kredi');
  assert.equal(priceText(0), 'Ücretsiz');
});

test('fiyat verisi yoksa çizgi gösterilir', () => {
  assert.equal(priceText(undefined), '—');
});
